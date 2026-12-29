import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  DuplicateEmailError,
  ValidationError,
  createUser,
} from '@/lib/createUser';
import {
  checkRateLimit,
  getClientIp,
  isPayloadTooLarge,
  isSafeProfileUrl,
  verifySameOrigin,
} from '@/lib/security';

const createUserRequestSchema = z.object({
  userType: z.enum(['consultant', 'firm', 'client']),
  email: z.string().trim().email('Valid email is required').max(255),
  password: z.string().min(10).max(100).optional(),
  sourceRef: z.string().max(100).optional(),
  language: z.enum(['en', 'ar']).optional().default('en'),
  profile: z
    .object({
      fullName: z.string().max(255).optional(),
      contactName: z.string().max(255).optional(),
      firmLegalName: z.string().max(255).optional(),
      organizationName: z.string().max(255).optional(),
      phone: z.string().max(40).optional(),
      phoneCountryCode: z.string().max(10).optional(),
      phoneNumber: z.string().max(30).optional(),
      nationality: z.string().max(100).optional(),
      countryOfResidence: z.string().max(100).optional(),
      country: z.string().max(100).optional(),
      roles: z.array(z.string()).optional(),
      roleType: z.string().max(80).optional(),
      experienceYears: z.string().max(40).optional(),
      mainDomain: z.string().max(120).optional(),
      profileUrl: z.string().max(512).refine(isSafeProfileUrl, 'Invalid profile URL scheme').optional(),
      startingTier: z.string().max(80).optional(),
      estimatedUpside: z.string().max(60).optional(),
      needType: z.string().max(80).optional(),
      primaryDomain: z.string().max(120).optional(),
      firmSize: z.string().max(64).optional(),
      estimatedWinback: z.string().max(60).optional(),
      domainArea: z.string().max(120).optional(),
      summary: z.string().max(4000).optional(),
      plannedBudget: z.string().max(40).optional(),
      estimatedValueKept: z.string().max(60).optional(),
    })
    .default({}),
});

export async function POST(req: NextRequest) {
  try {
    // Fail closed: direct account creation requires INTERNAL_API_KEY and constant-time comparison.
    const configuredKey = process.env.INTERNAL_API_KEY?.trim();
    if (!configuredKey) {
      return NextResponse.json(
        { ok: false, error: 'Endpoint disabled.' },
        { status: 403 }
      );
    }
    const providedKey = (req.headers.get('x-api-key') || '').trim();
    const expectedBuf = Buffer.from(configuredKey, 'utf8');
    const providedBuf = Buffer.from(providedKey, 'utf8');
    if (
      expectedBuf.length !== providedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, providedBuf)
    ) {
      return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
    }

    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    if (isPayloadTooLarge(req, 32_768)) {
      return NextResponse.json(
        { ok: false, error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    const ip = getClientIp(req);
    const rate = checkRateLimit(`users:${ip}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const parsed = createUserRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Validation failed',
          issues: z.flattenError(parsed.error).fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await createUser({
      ...parsed.data,
      email: parsed.data.email.trim().toLowerCase(),
    });

    return NextResponse.json(
      {
        ok: true,
        userId: result.userId,
        publicId: result.publicId,
        profileId: result.profileId,
        organizationId: result.organizationId,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof DuplicateEmailError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    }
    if (error instanceof ValidationError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }
    console.error('User creation API error:', error);
    return NextResponse.json(
      { ok: false, error: 'Unable to create user account right now.' },
      { status: 500 }
    );
  }
}
