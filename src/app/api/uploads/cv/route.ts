import { NextRequest, NextResponse } from 'next/server';
import { getAppEnv } from '@/lib/env';
import {
  MAX_CV_BYTES,
  isS3Configured,
  uploadCvToS3,
  validateCvBuffer,
} from '@/lib/s3';
import {
  checkRateLimit,
  getClientIp,
  isPayloadTooLarge,
  verifySameOrigin,
} from '@/lib/security';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_MULTIPART_BYTES = MAX_CV_BYTES + 512 * 1024; // 5.5 MB including multipart framing

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    if (isPayloadTooLarge(req, MAX_MULTIPART_BYTES)) {
      return NextResponse.json(
        { ok: false, error: 'CV file is too large. Maximum allowed size is 5 MB.' },
        { status: 413 }
      );
    }

    const ip = getClientIp(req);
    const rate = checkRateLimit(`cv-upload:${ip}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many uploads. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const formData = await req.formData();
    const entry = formData.get('file');
    if (!entry || typeof entry === 'string') {
      return NextResponse.json(
        { ok: false, error: 'Please attach a PDF, DOC, or DOCX file.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await entry.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const check = validateCvBuffer({
      fileName: entry.name,
      contentType: entry.type,
      buffer,
    });
    if (!check.ok) {
      return NextResponse.json({ ok: false, error: check.error }, { status: 400 });
    }

    if (!isS3Configured()) {
      if (getAppEnv() === 'production') {
        console.error('CV upload rejected: AWS_REGION and AWS_S3_BUCKET are not configured in production.');
        return NextResponse.json(
          {
            ok: false,
            error:
              'CV upload storage is temporarily unavailable. Please share a LinkedIn URL or try again shortly.',
          },
          { status: 503 }
        );
      }

      // Local/dev fallback until DevOps provisions the Amazon S3 bucket & IAM role.
      return NextResponse.json(
        {
          ok: true,
          storage: 'pending-s3',
          fileRef: `cv-attached:${check.safeName}`,
          fileName: check.safeName,
          notice:
            'Amazon S3 is not configured in this environment; recorded sanitized filename reference.',
        },
        { status: 200 }
      );
    }

    const uploaded = await uploadCvToS3({
      buffer,
      ext: check.ext,
      safeName: check.safeName,
      contentType: check.canonicalContentType,
    });

    return NextResponse.json(
      {
        ok: true,
        storage: 's3',
        fileRef: uploaded.fileRef,
        key: uploaded.key,
        fileName: check.safeName,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('CV upload API error:', error);
    return NextResponse.json(
      { ok: false, error: 'Unable to upload CV right now. Please try again shortly.' },
      { status: 500 }
    );
  }
}
