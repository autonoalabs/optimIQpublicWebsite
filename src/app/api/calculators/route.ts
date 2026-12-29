import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  computeClientRange,
  computeConsultantRange,
  computeFirmRange,
} from '@/lib/calculatorEngine';
import {
  checkRateLimit,
  getClientIp,
  isPayloadTooLarge,
  verifySameOrigin,
} from '@/lib/security';

const clientSchema = z.object({
  kind: z.literal('clients'),
  budgetSlider: z.number().min(0).max(100),
  who: z.enum(['Big-name global firm', 'Boutique firm', 'Mix of both']),
  projectKind: z.enum(['Strategy', 'Transformation', 'PMO & delivery']),
});

const consultantSchema = z.object({
  kind: z.literal('consultants'),
  role: z.enum(['Consultant', 'Strategic Advisor', 'Project Manager']),
  years: z.number().min(3).max(35),
  days: z.number().min(0).max(220),
  rate: z.number().min(200).max(3000),
});

const firmSchema = z.object({
  kind: z.literal('firms'),
  practitioners: z.number().min(2).max(200),
  lost: z.number().min(0).max(40),
  why: z.enum(['Lost to a big brand', 'Team was full', 'A mix of both']),
  valueSlider: z.number().min(0).max(100),
});

const calcRequestSchema = z.discriminatedUnion('kind', [
  clientSchema,
  consultantSchema,
  firmSchema,
]);

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json({ ok: false, error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    if (isPayloadTooLarge(req, 4_096)) {
      return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
    }
    const ip = getClientIp(req);
    const rate = checkRateLimit(`calc:${ip}`, 120, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please slow down.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const parsed = calcRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid calculator inputs.' }, { status: 400 });
    }

    const d = parsed.data;
    if (d.kind === 'clients') {
      const result = computeClientRange({
        budgetSlider: d.budgetSlider,
        who: d.who,
        kind: d.projectKind,
      });
      return NextResponse.json({ ok: true, kind: d.kind, ...result });
    }
    if (d.kind === 'consultants') {
      const result = computeConsultantRange({
        role: d.role,
        years: d.years,
        days: d.days,
        rate: d.rate,
      });
      return NextResponse.json({ ok: true, kind: d.kind, ...result });
    }
    const result = computeFirmRange({
      practitioners: d.practitioners,
      lost: d.lost,
      why: d.why,
      valueSlider: d.valueSlider,
    });
    return NextResponse.json({ ok: true, kind: d.kind, ...result });
  } catch (err) {
    console.error('Calculator API error:', err);
    return NextResponse.json({ ok: false, error: 'Unable to calculate right now.' }, { status: 500 });
  }
}
