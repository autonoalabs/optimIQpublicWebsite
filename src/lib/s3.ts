import 'server-only';

import crypto from 'crypto';
import path from 'path';
import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_EXTENSIONS = new Map<string, string[]>([
  ['.pdf', ['application/pdf']],
  ['.doc', ['application/msword', 'application/octet-stream']],
  [
    '.docx',
    [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/octet-stream',
    ],
  ],
]);

export interface S3Config {
  region: string;
  bucket: string;
  prefix: string;
  kmsKeyId?: string;
  endpoint?: string;
  forcePathStyle: boolean;
  credentials?: { accessKeyId: string; secretAccessKey: string };
}

declare global {
  // eslint-disable-next-line no-var
  var __optimiqS3Client: { key: string; client: S3Client } | undefined;
}

function normalizePrefix(raw: string | undefined): string {
  const cleaned = (raw || 'consultant-cvs/')
    .trim()
    .replace(/^\/+/, '')
    .replace(/\.\./g, '');
  if (!cleaned) return 'consultant-cvs/';
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function getS3Config(): S3Config | null {
  const region = (process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || '').trim();
  const bucket = (process.env.AWS_S3_BUCKET || '').trim();
  if (!region || !bucket) return null;

  const accessKeyId = (process.env.AWS_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.AWS_SECRET_ACCESS_KEY || '').trim();
  const endpoint = (process.env.AWS_S3_ENDPOINT || '').trim() || undefined;
  const kmsKeyId = (process.env.AWS_S3_KMS_KEY_ID || '').trim() || undefined;
  const forcePathStyle = process.env.AWS_S3_FORCE_PATH_STYLE === 'true';

  return {
    region,
    bucket,
    prefix: normalizePrefix(process.env.AWS_S3_PREFIX),
    kmsKeyId,
    endpoint,
    forcePathStyle,
    // Omit explicit credentials when unset so IAM roles / ECS / EC2 / EKS chains work automatically.
    credentials:
      accessKeyId && secretAccessKey ? { accessKeyId, secretAccessKey } : undefined,
  };
}

export function isS3Configured(): boolean {
  return getS3Config() !== null;
}

function getS3Client(config: S3Config): S3Client {
  const cacheKey = `${config.region}|${config.endpoint || ''}|${config.forcePathStyle}|${config.credentials?.accessKeyId || 'iam'}`;
  if (!globalThis.__optimiqS3Client || globalThis.__optimiqS3Client.key !== cacheKey) {
    globalThis.__optimiqS3Client = {
      key: cacheKey,
      client: new S3Client({
        region: config.region,
        endpoint: config.endpoint,
        forcePathStyle: config.forcePathStyle,
        credentials: config.credentials,
      }),
    };
  }
  return globalThis.__optimiqS3Client.client;
}

export function sanitizeCvFilename(rawName: string): string {
  const base = path.basename(rawName || 'cv.pdf').replace(/[^\w.\- ]+/g, '_').trim();
  if (!base || base === '.' || base === '..') return 'cv.pdf';
  return base.slice(0, 140);
}

/**
 * Verifies file extension, declared MIME type, file size, and leading magic bytes
 * to block renamed HTML/JS/executable uploads.
 */
export function validateCvBuffer(input: {
  fileName: string;
  contentType: string;
  buffer: Buffer;
}): { ok: true; ext: string; safeName: string; canonicalContentType: string } | { ok: false; error: string } {
  if (input.buffer.length === 0) {
    return { ok: false, error: 'Uploaded file is empty.' };
  }
  if (input.buffer.length > MAX_CV_BYTES) {
    return { ok: false, error: 'CV file must be 5 MB or smaller.' };
  }

  const safeName = sanitizeCvFilename(input.fileName);
  const ext = path.extname(safeName).toLowerCase();
  const allowedMimes = ALLOWED_EXTENSIONS.get(ext);
  if (!allowedMimes) {
    return { ok: false, error: 'Only PDF, DOC, or DOCX files are accepted.' };
  }

  const declared = (input.contentType || '').toLowerCase().split(';')[0].trim();
  if (declared && !allowedMimes.includes(declared)) {
    return { ok: false, error: 'Invalid CV file content type.' };
  }

  // Magic-byte signature check
  if (ext === '.pdf') {
    const header = input.buffer.subarray(0, 5).toString('ascii');
    if (header !== '%PDF-') {
      return { ok: false, error: 'File does not appear to be a valid PDF document.' };
    }
    return { ok: true, ext, safeName, canonicalContentType: 'application/pdf' };
  }

  if (ext === '.doc') {
    const isOle =
      input.buffer.length >= 8 &&
      input.buffer[0] === 0xd0 &&
      input.buffer[1] === 0xcf &&
      input.buffer[2] === 0x11 &&
      input.buffer[3] === 0xe0;
    if (!isOle) {
      return { ok: false, error: 'File does not appear to be a valid Word (.doc) document.' };
    }
    return { ok: true, ext, safeName, canonicalContentType: 'application/msword' };
  }

  // .docx is an OpenXML ZIP archive (PK\x03\x04)
  const isZip =
    input.buffer.length >= 4 &&
    input.buffer[0] === 0x50 &&
    input.buffer[1] === 0x4b &&
    input.buffer[2] === 0x03 &&
    input.buffer[3] === 0x04;
  if (!isZip) {
    return { ok: false, error: 'File does not appear to be a valid Word (.docx) document.' };
  }
  return {
    ok: true,
    ext,
    safeName,
    canonicalContentType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };
}

/**
 * Uploads a validated CV privately to Amazon S3 using server-generated UUID keys
 * and server-side encryption (AES256 by default, or AWS KMS when AWS_S3_KMS_KEY_ID is set).
 */
export async function uploadCvToS3(input: {
  buffer: Buffer;
  ext: string;
  safeName: string;
  contentType: string;
}): Promise<{ bucket: string; key: string; fileRef: string }> {
  const config = getS3Config();
  if (!config) {
    throw new Error('Amazon S3 is not configured (AWS_REGION and AWS_S3_BUCKET required).');
  }

  const now = new Date();
  const yyyy = String(now.getUTCFullYear());
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const key = `${config.prefix}${yyyy}/${mm}/${crypto.randomUUID()}${input.ext}`;

  const client = getS3Client(config);
  await client.send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: input.buffer,
      ContentType: input.contentType,
      ContentDisposition: `attachment; filename="${input.safeName.replace(/"/g, '')}"`,
      ServerSideEncryption: config.kmsKeyId ? 'aws:kms' : 'AES256',
      ...(config.kmsKeyId ? { SSEKMSKeyId: config.kmsKeyId } : {}),
      Metadata: {
        'original-filename': encodeURIComponent(input.safeName),
        'uploaded-at': now.toISOString(),
        source: 'optimiq-public-website',
      },
    })
  );

  return {
    bucket: config.bucket,
    key,
    fileRef: `s3://${config.bucket}/${key}`,
  };
}

/**
 * Generates a short-lived presigned GET URL for private CV retrieval by authenticated staff/portal services.
 */
export async function getCvPresignedUrl(key: string, expiresInSec = 300): Promise<string> {
  const config = getS3Config();
  if (!config) {
    throw new Error('Amazon S3 is not configured.');
  }
  const client = getS3Client(config);
  const safeExpires = Math.min(900, Math.max(60, Math.round(expiresInSec)));
  return getSignedUrl(
    client,
    new GetObjectCommand({
      Bucket: config.bucket,
      Key: key,
    }),
    { expiresIn: safeExpires }
  );
}
