import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { insertRow } from '@/lib/db';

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
  profileUrl: z.string().trim().min(4, 'LinkedIn URL or CV link is required').max(512),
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

const submissionSchema = z.discriminatedUnion('kind', [
  clientSchema,
  consultantSchema,
  firmSchema,
  contactSchema,
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = submissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Validation failed',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    let insertId = 0;

    if (data.kind === 'client') {
      insertId = await insertRow(
        `INSERT INTO client_inquiries
         (full_name, work_email, phone, organization, need_type, domain_area, summary, planned_budget, estimated_value_kept, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.fullName,
          data.workEmail,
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
    } else if (data.kind === 'consultant') {
      insertId = await insertRow(
        `INSERT INTO consultant_applications
         (role_type, full_name, work_email, phone, experience_years, main_domain, profile_url, starting_tier, estimated_upside, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.roleType,
          data.fullName,
          data.workEmail,
          data.phone,
          data.experienceYears,
          data.mainDomain,
          data.profileUrl,
          data.startingTier,
          data.estimatedUpside,
          data.language,
        ]
      );
    } else if (data.kind === 'firm') {
      insertId = await insertRow(
        `INSERT INTO firm_partnerships
         (firm_name, contact_name_title, work_email, phone, need_type, primary_domain, firm_size, estimated_winback, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.firmName,
          data.contactNameTitle,
          data.workEmail,
          data.phone,
          data.needType,
          data.primaryDomain,
          data.firmSize,
          data.estimatedWinback,
          data.language,
        ]
      );
    } else {
      insertId = await insertRow(
        `INSERT INTO contact_messages
         (full_name, email, phone, sender_role, message, language)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [data.fullName, data.email, data.phone, data.senderRole, data.message, data.language]
      );
    }

    return NextResponse.json({ ok: true, id: insertId, kind: data.kind }, { status: 201 });
  } catch (error) {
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
