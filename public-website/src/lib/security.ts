import type { NextRequest } from 'next/server';

interface RateBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateBucket>();
let lastPruneAt = 0;

/**
 * Extracts the client IP address from standard proxy headers.
 */
export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return '127.0.0.1';
}

/**
 * Sliding-window in-memory rate limiter keyed by route + client IP.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (now - lastPruneAt > 60_000) {
    lastPruneAt = now;
    for (const [bucketKey, bucket] of rateBuckets.entries()) {
      const active = bucket.timestamps.filter((t) => t > cutoff);
      if (active.length === 0) {
        rateBuckets.delete(bucketKey);
      } else {
        bucket.timestamps = active;
      }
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
 * Rejects cross-origin browser POST requests to mitigate CSRF.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const host = (req.headers.get('x-forwarded-host') || req.headers.get('host') || '').toLowerCase();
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
 * Blocks dangerous URI schemes (javascript:, data:, vbscript:) in user-supplied profile URLs.
 */
export function isSafeProfileUrl(value: string): boolean {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return false;
  if (
    trimmed.startsWith('javascript:') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('vbscript:')
  ) {
    return false;
  }
  return true;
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
