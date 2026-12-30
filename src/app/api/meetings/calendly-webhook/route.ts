import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { upsertProspect } from '@/lib/prospects';
import { isPayloadTooLarge } from '@/lib/security';
import { getAppEnv } from '@/lib/env';

/**
 * Verifies Calendly's `Calendly-Webhook-Signature: t=<timestamp>,v1=<hex_hmac>` header.
 * Rejects replayed payloads older than 5 minutes.
 */
function verifyCalendlySignature(
  rawBody: string,
  header: string | null,
  signingKey: string
): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(
    header.split(',').map((segment) => {
      const idx = segment.indexOf('=');
      return idx > -1
        ? [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()]
        : [segment.trim(), ''];
    })
  );
  const timestamp = parts.t;
  const sig = parts.v1;
  if (!timestamp || !sig) return false;

  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum) || Math.abs(Math.floor(Date.now() / 1000) - tsNum) > 300) {
    return false;
  }

  const expectedHex = crypto
    .createHmac('sha256', signingKey)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const providedBuf = Buffer.from(sig, 'hex');
  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

/**
 * Receives Calendly webhook events (`invitee.created`) and records prospects
 * automatically in the `prospects` table (`source = 'calendly_booking'`).
 */
export async function POST(req: NextRequest) {
  if (isPayloadTooLarge(req, 65_536)) {
    return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
  }

  const signingKey = process.env.CALENDLY_WEBHOOK_SIGNING_KEY?.trim() || '';
  if (!signingKey) {
    if (getAppEnv() === 'production') {
      return NextResponse.json(
        { ok: false, error: 'Webhook signing key is not configured.' },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { ok: false, error: 'CALENDLY_WEBHOOK_SIGNING_KEY is not configured.' },
      { status: 503 }
    );
  }

  const rawBody = await req.text();
  const sigHeader = req.headers.get('calendly-webhook-signature');
  if (!verifyCalendlySignature(rawBody, sigHeader, signingKey)) {
    return NextResponse.json({ ok: false, error: 'Invalid webhook signature.' }, { status: 401 });
  }

  try {
    const body = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        email?: string;
        name?: string;
        scheduled_event?: { name?: string; start_time?: string };
      };
    };

    if (body.event !== 'invitee.created') {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
    }

    const email = (body.payload?.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return NextResponse.json({ ok: false, error: 'Missing invitee email.' }, { status: 400 });
    }

    const eventName = body.payload?.scheduled_event?.name || 'Calendly Call';
    const startTime = body.payload?.scheduled_event?.start_time || '';
    const detail = [startTime, eventName].filter(Boolean).join(' · ');

    const result = await upsertProspect({
      email,
      fullName: body.payload?.name || null,
      audience: 'Other',
      source: 'calendly_booking',
      sourceDetail: detail,
      language: 'en',
    });

    return NextResponse.json(
      { ok: true, prospectId: result.prospectId, status: result.status },
      { status: 200 }
    );
  } catch (error) {
    console.error('Calendly webhook error:', error);
    return NextResponse.json({ ok: false, error: 'Invalid webhook payload.' }, { status: 400 });
  }
}
