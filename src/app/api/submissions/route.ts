import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { insertRow } from '@/lib/db';
import { DuplicateEmailError, createUser } from '@/lib/createUser';
import { sendWelcomeTempPasswordEmail } from '@/lib/email';
import { upsertProspect } from '@/lib/prospects';
import {
  canonicalizeEmail,
  checkRateLimit,
  getClientIp,
  isBotSubmission,
  isPayloadTooLarge,
  isSafeProfileUrl,
  verifySameOrigin,
  verifyTurnstileToken,
} from '@/lib/security';

const langSchema = z.enum(['en', 'ar']).default('en');

const clientSchema = z.object({
  kind: z.literal('client'),
  fullName: z.string().trim().min(2, 'Full name is required').max(160),
  workEmail: z.string().trim().email('Valid work email is required').max(190),
  phone: z.string().trim().min(5, 'Phone or WhatsApp is required').max(64),
  organization: z.string().trim().min(2, 'Organization is required').max(190),
  needType: z.string().trim().min(2).max(80),
  domainArea: z.string().trim().min(2).max(120),
  summary: z.string().trim().max(4000).optional().default(''),
  plannedBudget: z.string().trim().max(40).optional().default(''),
  estimatedValueKept: z.string().trim().max(60).optional().default(''),
  language: langSchema,
});

const consultantSchema = z.object({
  kind: z.literal('consultant'),
  roleType: z.string().trim().min(2).max(80),
  fullName: z.string().trim().min(2, 'Full name is required').max(160),
  workEmail: z.string().trim().email('Valid work email is required').max(190),
  phone: z.string().trim().min(5, 'Phone or WhatsApp is required').max(64),
  experienceYears: z.string().trim().min(1).max(40),
  mainDomain: z.string().trim().min(2).max(120),
  profileUrl: z
    .string()
    .trim()
    .min(4, 'LinkedIn URL or CV link is required')
    .max(512)
    .refine(isSafeProfileUrl, 'Invalid profile URL scheme'),
  startingTier: z.string().trim().max(80).optional().default(''),
  estimatedUpside: z.string().trim().max(60).optional().default(''),
  language: langSchema,
});

const firmSchema = z.object({
  kind: z.literal('firm'),
  firmName: z.string().trim().min(2, 'Firm name is required').max(190),
  contactNameTitle: z.string().trim().min(2, 'Your name & title is required').max(160),
  workEmail: z.string().trim().email('Valid work email is required').max(190),
  phone: z.string().trim().min(5, 'Phone or WhatsApp is required').max(64),
  needType: z.string().trim().min(2).max(80),
  primaryDomain: z.string().trim().min(2).max(120),
  firmSize: z.string().trim().min(2).max(64),
  estimatedWinback: z.string().trim().max(60).optional().default(''),
  language: langSchema,
});

const contactSchema = z.object({
  kind: z.literal('contact'),
  fullName: z.string().trim().min(2, 'Full name is required').max(160),
  email: z.string().trim().email('Valid email is required').max(190),
  phone: z.string().trim().max(64).optional().default(''),
  senderRole: z.string().trim().min(2).max(60),
  message: z.string().trim().min(5, 'Message is required').max(4000),
  language: langSchema,
});

const conceptNoteSchema = z.object({
  kind: z.literal('concept_note'),
  email: z.string().trim().email('Valid email is required').max(190),
  audience: z.enum(['Clients', 'Consultants', 'Firms']),
  language: langSchema,
});

const submissionSchema = z.discriminatedUnion('kind', [
  clientSchema,
  consultantSchema,
  firmSchema,
  contactSchema,
  conceptNoteSchema,
]);

export async function POST(req: NextRequest) {
  try {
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
    const rate = checkRateLimit(`submissions:${ip}`, 8, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many submissions. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();

    if (
      body &&
      typeof body === 'object' &&
      isBotSubmission({
        websiteHp: typeof body.websiteHp === 'string' ? body.websiteHp : undefined,
        formLoadedAt: typeof body.formLoadedAt === 'number' ? body.formLoadedAt : undefined,
        minElapsedMs: 2000,
      })
    ) {
      return NextResponse.json(
        { ok: false, error: 'Submission rejected by automated spam protection.' },
        { status: 400 }
      );
    }

    const turnstileOk = await verifyTurnstileToken(
      body && typeof body === 'object' && typeof body.turnstileToken === 'string'
        ? body.turnstileToken
        : undefined,
      ip
    );
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: 'Verification check failed. Please try again.' },
        { status: 403 }
      );
    }

    const parsed = submissionSchema.safeParse(body);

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

    const data = parsed.data;
    // Per-canonical-mailbox rate limit + global hourly registration safety valve
    const submittedEmail =
      data.kind === 'contact' || data.kind === 'concept_note'
        ? data.email
        : data.workEmail;
    const { canonical: canonicalMailbox } = canonicalizeEmail(submittedEmail);
    const mailboxRate = checkRateLimit(
      `submissions:mailbox:${data.kind}:${canonicalMailbox}`,
      data.kind === 'contact' || data.kind === 'concept_note' ? 3 : 2,
      60 * 60 * 1000
    );
    if (!mailboxRate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Too many recent requests for this email address. Please wait before trying again.',
        },
        { status: 429, headers: { 'Retry-After': String(mailboxRate.retryAfterSec) } }
      );
    }

    if (data.kind === 'client' || data.kind === 'consultant' || data.kind === 'firm') {
      const globalCap = Math.max(10, Number(process.env.MAX_REGISTRATIONS_PER_HOUR || 40));
      const globalRate = checkRateLimit('submissions:global:registrations', globalCap, 60 * 60 * 1000);
      if (!globalRate.allowed) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Registration is temporarily busy. Please try again shortly.',
          },
          { status: 429, headers: { 'Retry-After': String(globalRate.retryAfterSec) } }
        );
      }
    }

    let insertId = 0;

    if (data.kind === 'client') {
      const workEmail = data.workEmail.toLowerCase();
      const account = await createUser({
        userType: 'client',
        email: workEmail,
        language: data.language,
        profile: {
          contactName: data.fullName,
          organizationName: data.organization,
          phone: data.phone,
          needType: data.needType,
          domainArea: data.domainArea,
          summary: data.summary,
          plannedBudget: data.plannedBudget,
          estimatedValueKept: data.estimatedValueKept,
        },
      });

      insertId = await insertRow(
        `INSERT INTO client_inquiries
         (full_name, work_email, phone, organization, need_type, domain_area, summary, planned_budget, estimated_value_kept, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.fullName,
          workEmail,
          data.phone,
          data.organization,
          data.needType,
          data.domainArea,
          data.summary,
          data.plannedBudget,
          data.estimatedValueKept,
          data.language,
        ]
      );

      const emailResult = account.temporaryPassword
        ? await sendWelcomeTempPasswordEmail({
            email: workEmail,
            fullName: data.fullName,
            userType: 'client',
            temporaryPassword: account.temporaryPassword,
            language: data.language,
          })
        : { sent: false };

      return NextResponse.json(
        {
          ok: true,
          id: insertId,
          kind: data.kind,
          publicId: account.publicId,
          emailSent: emailResult.sent,
        },
        { status: 201 }
      );
    }

    if (data.kind === 'consultant') {
      const workEmail = data.workEmail.toLowerCase();
      const account = await createUser({
        userType: 'consultant',
        email: workEmail,
        language: data.language,
        profile: {
          fullName: data.fullName,
          phone: data.phone,
          roles: [data.roleType],
          roleType: data.roleType,
          experienceYears: data.experienceYears,
          mainDomain: data.mainDomain,
          profileUrl: data.profileUrl,
          startingTier: data.startingTier,
          estimatedUpside: data.estimatedUpside,
        },
      });

      insertId = await insertRow(
        `INSERT INTO consultant_applications
         (role_type, full_name, work_email, phone, experience_years, main_domain, profile_url, starting_tier, estimated_upside, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.roleType,
          data.fullName,
          workEmail,
          data.phone,
          data.experienceYears,
          data.mainDomain,
          data.profileUrl,
          data.startingTier,
          data.estimatedUpside,
          data.language,
        ]
      );

      const emailResult = account.temporaryPassword
        ? await sendWelcomeTempPasswordEmail({
            email: workEmail,
            fullName: data.fullName,
            userType: 'consultant',
            temporaryPassword: account.temporaryPassword,
            language: data.language,
          })
        : { sent: false };

      return NextResponse.json(
        {
          ok: true,
          id: insertId,
          kind: data.kind,
          publicId: account.publicId,
          emailSent: emailResult.sent,
        },
        { status: 201 }
      );
    }

    if (data.kind === 'firm') {
      const workEmail = data.workEmail.toLowerCase();
      const account = await createUser({
        userType: 'firm',
        email: workEmail,
        language: data.language,
        profile: {
          firmLegalName: data.firmName,
          contactName: data.contactNameTitle,
          phone: data.phone,
          needType: data.needType,
          primaryDomain: data.primaryDomain,
          firmSize: data.firmSize,
          estimatedWinback: data.estimatedWinback,
        },
      });

      insertId = await insertRow(
        `INSERT INTO firm_partnerships
         (firm_name, contact_name_title, work_email, phone, need_type, primary_domain, firm_size, estimated_winback, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.firmName,
          data.contactNameTitle,
          workEmail,
          data.phone,
          data.needType,
          data.primaryDomain,
          data.firmSize,
          data.estimatedWinback,
          data.language,
        ]
      );

      const emailResult = account.temporaryPassword
        ? await sendWelcomeTempPasswordEmail({
            email: workEmail,
            fullName: data.contactNameTitle,
            userType: 'firm',
            temporaryPassword: account.temporaryPassword,
            language: data.language,
          })
        : { sent: false };

      return NextResponse.json(
        {
          ok: true,
          id: insertId,
          kind: data.kind,
          publicId: account.publicId,
          emailSent: emailResult.sent,
        },
        { status: 201 }
      );
    }

    if (data.kind === 'concept_note') {
      const audienceMap = {
        Clients: 'Client',
        Consultants: 'Consultant',
        Firms: 'Firm',
      } as const;
      const result = await upsertProspect({
        email: data.email.toLowerCase(),
        audience: audienceMap[data.audience],
        source: 'concept_note',
        sourceDetail: `${data.audience} Concept Note`,
        language: data.language,
      });
      return NextResponse.json(
        {
          ok: true,
          id: result.prospectId,
          kind: data.kind,
          status: result.status,
        },
        { status: 201 }
      );
    }

    insertId = await insertRow(
      `INSERT INTO contact_messages
       (full_name, email, phone, sender_role, message, language)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.fullName, data.email.toLowerCase(), data.phone, data.senderRole, data.message, data.language]
    );

    return NextResponse.json({ ok: true, id: insertId, kind: data.kind }, { status: 201 });
  } catch (error) {
    if (error instanceof DuplicateEmailError) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'An account with this email is already registered. Please log in to the Members Portal.',
        },
        { status: 409 }
      );
    }
    console.error('Submission API error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: 'We could not process your submission right now. Please try again shortly.',
      },
      { status: 500 }
    );
  }
}
