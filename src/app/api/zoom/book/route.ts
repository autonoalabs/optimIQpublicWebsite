import { NextRequest, NextResponse } from 'next/server';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { z } from 'zod';
import { getPool } from '@/lib/db';
import { sendZoomBookingEmail } from '@/lib/email';
import {
  buildGoogleCalendarUrl,
  buildZoomIcsInvite,
  DEFAULT_MEETING_EMAIL,
} from '@/lib/ics';
import {
  createMeetingForProvider,
  getProviderLabel,
  resolveBookingProvider,
} from '@/lib/meetingProvider';
import { upsertProspect } from '@/lib/prospects';
import {
  canonicalizeEmail,
  checkRateLimit,
  getClientIp,
  isBotSubmission,
  isPayloadTooLarge,
  verifySameOrigin,
  verifyTurnstileToken,
} from '@/lib/security';
import {
  computeDurationMinutes,
  listUpcomingZoomSlots,
  normalizeSlotDate,
} from '@/lib/zoomSlots';

const bookSchema = z.object({
  slotId: z.number().int().positive(),
  fullName: z.string().trim().min(2, 'Full name is required').max(160),
  email: z.string().trim().email('Valid email address is required').max(190),
  phone: z.string().trim().max(64).optional().default(''),
  organization: z.string().trim().max(190).optional().default(''),
  audience: z.enum(['Client', 'Consultant', 'Firm', 'Other']).optional().default('Client'),
  topic: z.string().trim().max(240).optional().default(''),
  language: z.enum(['en', 'ar']).optional().default('en'),
});

interface LockedSlotRow extends RowDataPacket {
  id: number;
  slot_date: string | Date;
  start_time: string;
  end_time: string;
  timezone: string;
  capacity: number;
  booked_count: number;
  is_active: number;
}

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    if (isPayloadTooLarge(req, 16_384)) {
      return NextResponse.json(
        { ok: false, error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    const ip = getClientIp(req);
    const rate = checkRateLimit(`zoom:book:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many booking attempts. Please wait a few minutes.' },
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
        { ok: false, error: 'Booking rejected by automated spam protection.' },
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

    const parsed = bookSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Please check your booking details and try again.',
          issues: z.flattenError(parsed.error).fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const normalizedEmail = data.email.toLowerCase();
    const { canonical: canonicalMailbox } = canonicalizeEmail(normalizedEmail);
    const mailboxRate = checkRateLimit(
      `zoom:book:mailbox:${canonicalMailbox}`,
      2,
      60 * 60 * 1000
    );
    if (!mailboxRate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Too many recent booking attempts for this email address. Please wait before trying again.',
        },
        { status: 429, headers: { 'Retry-After': String(mailboxRate.retryAfterSec) } }
      );
    }
    const resolved = resolveBookingProvider();
    const activeProvider = resolved === 'calendly' ? 'zoom' : resolved;
    const providerLabel = getProviderLabel(activeProvider);
    const prospectSource = activeProvider === 'teams' ? 'teams_booking' : 'zoom_booking';

    const pool = getPool();
    const conn = await pool.getConnection();

    let bookingId = 0;
    let slotDate = '';
    let startTime = '';
    let endTime = '';
    let timezone = 'Asia/Dubai';

    try {
      await conn.beginTransaction();

      const [rows] = await conn.execute<LockedSlotRow[]>(
        `SELECT id, slot_date, start_time, end_time, timezone, capacity, booked_count, is_active
         FROM zoom_slots
         WHERE id = ?
         FOR UPDATE`,
        [data.slotId]
      );

      if (rows.length === 0 || Number(rows[0].is_active) !== 1) {
        await conn.rollback();
        const { nextAvailableSlot } = await listUpcomingZoomSlots();
        return NextResponse.json(
          {
            ok: false,
            error: 'Selected slot is no longer available. Please choose another slot.',
            nextAvailableSlot,
          },
          { status: 404 }
        );
      }

      const slot = rows[0];
      slotDate = normalizeSlotDate(slot.slot_date);
      startTime = String(slot.start_time).slice(0, 5);
      endTime = String(slot.end_time).slice(0, 5);
      timezone = slot.timezone || 'Asia/Dubai';

      const todayIso = new Date().toISOString().slice(0, 10);
      if (slotDate < todayIso) {
        await conn.rollback();
        const { nextAvailableSlot } = await listUpcomingZoomSlots();
        return NextResponse.json(
          {
            ok: false,
            error: 'This slot has already passed. Please choose an upcoming weekend slot.',
            nextAvailableSlot,
          },
          { status: 409 }
        );
      }

      if (Number(slot.booked_count) >= Number(slot.capacity)) {
        await conn.rollback();
        const { nextAvailableSlot } = await listUpcomingZoomSlots();
        return NextResponse.json(
          {
            ok: false,
            error: 'This slot is now full. Please select the next available slot.',
            nextAvailableSlot,
          },
          { status: 409 }
        );
      }

      const [dupRows] = await conn.execute<RowDataPacket[]>(
        `SELECT id FROM zoom_bookings
         WHERE slot_id = ? AND email = ? AND status = 'confirmed'
         LIMIT 1`,
        [data.slotId, normalizedEmail]
      );
      if (dupRows.length > 0) {
        await conn.rollback();
        return NextResponse.json(
          {
            ok: false,
            error: 'You have already booked this slot with that email address.',
          },
          { status: 409 }
        );
      }

      const [upd] = await conn.execute<ResultSetHeader>(
        `UPDATE zoom_slots
         SET booked_count = booked_count + 1
         WHERE id = ? AND booked_count < capacity`,
        [data.slotId]
      );
      if (upd.affectedRows !== 1) {
        await conn.rollback();
        const { nextAvailableSlot } = await listUpcomingZoomSlots();
        return NextResponse.json(
          {
            ok: false,
            error: 'This slot was just booked. Please select the next available slot.',
            nextAvailableSlot,
          },
          { status: 409 }
        );
      }

      const [ins] = await conn.execute<ResultSetHeader>(
        `INSERT INTO zoom_bookings
           (slot_id, full_name, email, phone, organization, audience, topic, language, status, provider)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)`,
        [
          data.slotId,
          data.fullName,
          normalizedEmail,
          data.phone || null,
          data.organization || null,
          data.audience,
          data.topic || null,
          data.language,
          activeProvider,
        ]
      );
      bookingId = ins.insertId;
      await conn.commit();
    } catch (txErr) {
      await conn.rollback().catch(() => {});
      throw txErr;
    } finally {
      conn.release();
    }

    // Record lead/prospect row for this booking (stays inactive if already registered)
    const detail = [`${slotDate} ${startTime} (${timezone})`, data.topic].filter(Boolean).join(' · ');
    await upsertProspect({
      email: normalizedEmail,
      fullName: data.fullName,
      phone: data.phone,
      organization: data.organization,
      audience: data.audience,
      source: prospectSource,
      sourceDetail: detail,
      language: data.language,
    }).catch((err) => {
      console.warn('Prospect upsert skipped after booking:', err instanceof Error ? err.message : 'unknown error');
    });

    // Create Zoom or Microsoft Teams meeting after DB slot lock commits
    const durationMinutes = computeDurationMinutes(startTime, endTime);
    const meeting = await createMeetingForProvider(activeProvider, {
      topic: `OptimIQ Consultus — Intro Call (${data.audience})`,
      slotDate,
      startTime,
      endTime,
      durationMinutes,
      timezone,
      agenda: [
        `Booked by: ${data.fullName}`,
        data.organization ? `Organization: ${data.organization}` : '',
        data.topic ? `Topic: ${data.topic}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
    });

    if (meeting.meetingId || meeting.joinUrl || meeting.startUrl || meeting.password) {
      await pool.execute(
        `UPDATE zoom_bookings
         SET zoom_meeting_id = ?, zoom_join_url = ?, zoom_start_url = ?, zoom_password = ?
         WHERE id = ?`,
        [meeting.meetingId, meeting.joinUrl, meeting.startUrl, meeting.password, bookingId]
      );
    }

    const meetingTitle = `OptimIQ Consultus — ${providerLabel} Intro Call (${data.audience})`;
    const calendarDescription = [
      `OptimIQ Consultus introduction call (${data.audience})`,
      data.organization ? `Organization: ${data.organization}` : '',
      data.topic ? `Topic: ${data.topic}` : '',
      meeting.joinUrl
        ? `${providerLabel} join link: ${meeting.joinUrl}`
        : `${providerLabel} meeting link to follow by email.`,
      meeting.password ? `Passcode: ${meeting.password}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const organizerEmail = (
      process.env.ZOOM_HOST_NOTIFY_EMAIL?.trim() || DEFAULT_MEETING_EMAIL
    ).toLowerCase();

    const icsContent = buildZoomIcsInvite({
      uid: `meeting-booking-${bookingId}@optimiqconsultus.com`,
      title: meetingTitle,
      slotDate,
      startTime,
      endTime,
      timezone,
      description: calendarDescription,
      location: meeting.joinUrl || `${providerLabel} (link to follow by email)`,
      organizerEmail,
      attendeeEmail: normalizedEmail,
      attendeeName: data.fullName,
    });

    const googleCalendarUrl = buildGoogleCalendarUrl({
      title: meetingTitle,
      slotDate,
      startTime,
      endTime,
      timezone,
      description: calendarDescription,
      location: meeting.joinUrl || `${providerLabel} (link to follow by email)`,
    });

    const emailResult = await sendZoomBookingEmail({
      bookingId,
      email: normalizedEmail,
      fullName: data.fullName,
      phone: data.phone,
      organization: data.organization,
      slotDate,
      startTime,
      endTime,
      timezone,
      audience: data.audience,
      topic: data.topic,
      joinUrl: meeting.joinUrl,
      password: meeting.password,
      icsContent,
      providerLabel,
      language: data.language,
    });

    return NextResponse.json(
      {
        ok: true,
        booking: {
          id: bookingId,
          slotId: data.slotId,
          slotDate,
          startTime,
          endTime,
          timezone,
          provider: activeProvider,
          providerLabel,
          joinUrl: meeting.joinUrl,
          password: meeting.password,
          zoomMode: meeting.mode,
          meetingMode: meeting.mode,
          emailSent: emailResult.sent,
          icsContent,
          googleCalendarUrl,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Meeting booking API error:', error);
    return NextResponse.json(
      { ok: false, error: 'Could not complete your booking right now. Please try again shortly.' },
      { status: 500 }
    );
  }
}
