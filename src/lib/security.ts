import type { NextRequest } from 'next/server';

interface RateBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateBucket>();
const MAX_RATE_BUCKETS = 10_000;
let lastPruneAt = 0;

const PLUS_ALIAS_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'icloud.com',
  'me.com',
  'mac.com',
  'proton.me',
  'protonmail.com',
  'pm.me',
  'fastmail.com',
  'yahoo.com',
  'ymail.com',
]);

/**
 * Normalises an email to its canonical mailbox identity to block subaddress (`+alias`)
 * and Gmail dot-trick duplicates (e.g. `n.a.c.majid+1@gmail.com` -> `nacmajid@gmail.com`).
 */
export function canonicalizeEmail(rawEmail: string): {
  raw: string;
  canonical: string;
  localBase: string;
  domain: string;
  isGmail: boolean;
  isPlusAliasProvider: boolean;
} {
  const raw = rawEmail.trim().toLowerCase();
  const atIdx = raw.lastIndexOf('@');
  if (atIdx <= 0) {
    return {
      raw,
      canonical: raw,
      localBase: raw,
      domain: '',
      isGmail: false,
      isPlusAliasProvider: false,
    };
  }
  const localPart = raw.slice(0, atIdx);
  let domain = raw.slice(atIdx + 1);
  if (domain === 'googlemail.com') domain = 'gmail.com';
  const isGmail = domain === 'gmail.com';
  const isPlusAliasProvider = isGmail || PLUS_ALIAS_DOMAINS.has(domain);

  let localBase = localPart;
  if (isPlusAliasProvider) {
    const plusIdx = localBase.indexOf('+');
    if (plusIdx >= 0) localBase = localBase.slice(0, plusIdx);
  }
  if (isGmail) {
    localBase = localBase.replace(/\./g, '');
  }

  return {
    raw,
    canonical: `${localBase}@${domain}`,
    localBase,
    domain,
    isGmail,
    isPlusAliasProvider,
  };
}

/**
 * Extracts the client IP address from trusted proxy headers.
 * Prefers Cloudflare's authoritative `cf-connecting-ip` header when present.
 */
export function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp.slice(0, 64);
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);
  return '127.0.0.1';
}

/**
 * Sliding-window in-memory rate limiter with bounded memory (evicts oldest keys at cap).
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (now - lastPruneAt > 60_000 || rateBuckets.size > MAX_RATE_BUCKETS) {
    lastPruneAt = now;
    for (const [bucketKey, bucket] of rateBuckets.entries()) {
      const active = bucket.timestamps.filter((t) => t > cutoff);
      if (active.length === 0) {
        rateBuckets.delete(bucketKey);
      } else {
        bucket.timestamps = active;
      }
    }
    while (rateBuckets.size >= MAX_RATE_BUCKETS) {
      const oldestKey = rateBuckets.keys().next().value;
      if (oldestKey === undefined) break;
      rateBuckets.delete(oldestKey);
    }
  }

  const existing = rateBuckets.get(key) ?? { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((t) => t > cutoff);

  if (existing.timestamps.length >= maxRequests) {
    const oldest = existing.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateBuckets.set(key, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.timestamps.push(now);
  rateBuckets.set(key, existing);
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Optional Cloudflare Turnstile server-side verification.
 * Skips cleanly when TURNSTILE_SECRET_KEY is unset; fails closed once configured.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  const trimmed = (token || '').trim();
  if (!trimmed) return false;
  try {
    const form = new URLSearchParams({
      secret,
      response: trimmed,
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    });
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      cache: 'no-store',
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/**
 * Rejects cross-origin browser POST requests to mitigate CSRF.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  if (req.headers.get('sec-fetch-site') === 'cross-site') {
    return false;
  }

  const rawHost = req.headers.get('x-forwarded-host') || req.headers.get('host') || '';
  const host = rawHost.split(',')[0].trim().toLowerCase();
  if (!host) return true;

  const origin = req.headers.get('origin');
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === host;
    } catch {
      return false;
    }
  }

  const referer = req.headers.get('referer');
  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === host;
    } catch {
      return false;
    }
  }

  return true;
}

/**
 * Checks Content-Length header to prevent oversized JSON payload DoS.
 */
export function isPayloadTooLarge(req: NextRequest, maxBytes = 32_768): boolean {
  const raw = req.headers.get('content-length');
  if (!raw) return false;
  const len = Number(raw);
  return Number.isFinite(len) && len > maxBytes;
}

/**
 * Allows only http(s) URLs, private Amazon S3 references (`s3://<bucket>/<key>`),
 * or safe local fallback `cv-attached:<filename>` references in user-supplied profile URLs.
 */
export function isSafeProfileUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.toLowerCase().startsWith('cv-attached:')) {
    const filePart = trimmed.slice('cv-attached:'.length);
    if (!filePart || filePart.length > 200) return false;
    if (/[\\/\u0000-\u001f]/.test(filePart) || filePart.includes('..')) return false;
    return true;
  }
  if (trimmed.toLowerCase().startsWith('s3://')) {
    if (trimmed.length > 512 || /[\\\u0000-\u001f]/.test(trimmed) || trimmed.includes('..')) {
      return false;
    }
    return /^s3:\/\/[a-z0-9][a-z0-9.\-]{1,62}\/[a-zA-Z0-9!_.*'()\/\-]+$/.test(trimmed);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Evaluates honeypot field and minimum form-fill duration to block automated bots.
 */
export function isBotSubmission(input: {
  websiteHp?: string;
  formLoadedAt?: number;
  minElapsedMs?: number;
}): boolean {
  if (input.websiteHp && input.websiteHp.trim().length > 0) {
    return true;
  }
  if (typeof input.formLoadedAt === 'number' && Number.isFinite(input.formLoadedAt)) {
    const elapsed = Date.now() - input.formLoadedAt;
    const minMs = input.minElapsedMs ?? 1000;
    if (elapsed >= 0 && elapsed < minMs) {
      return true;
    }
  }
  return false;
}
