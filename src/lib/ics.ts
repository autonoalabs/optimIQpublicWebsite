/**
 * Minimal, dependency-free RFC 5545 (.ics) calendar invite generator
 * plus Google Calendar quick-add URL builder.
 */

export const DEFAULT_MEETING_EMAIL = 'meet@optimiqconsultus.com';

export interface CalendarInviteInput {
  uid: string;
  title: string;
  slotDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  timezone: string; // IANA timezone, e.g. 'Asia/Dubai'
  description: string;
  location?: string | null;
  organizerEmail?: string;
  organizerName?: string;
  attendeeEmail?: string;
  attendeeName?: string;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function formatUtcStamp(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

/**
 * Converts a local wall-clock date/time inside an IANA timezone into a UTC Date
 * using built-in `Intl.DateTimeFormat` (handles DST cleanly, zero dependencies).
 */
export function zonedDateTimeToUtc(dateIso: string, timeHm: string, timezone: string): Date {
  const [y, m, d] = dateIso.split('-').map(Number);
  const [hh, mm] = timeHm.slice(0, 5).split(':').map(Number);
  const naiveUtcMs = Date.UTC(y, m - 1, d, hh, mm, 0);

  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const parts = dtf.formatToParts(new Date(naiveUtcMs));
  const map: Record<string, number> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = Number(p.value);
  }
  const hour = map.hour === 24 ? 0 : map.hour;
  const tzAsUtcMs = Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, map.second);
  const offsetMs = tzAsUtcMs - naiveUtcMs;
  return new Date(naiveUtcMs - offsetMs);
}

/**
 * Generates an RFC 5545 iCalendar string compatible with Google Calendar,
 * Microsoft Outlook, and Apple Calendar.
 */
export function buildZoomIcsInvite(input: CalendarInviteInput): string {
  const startUtc = zonedDateTimeToUtc(input.slotDate, input.startTime, input.timezone);
  const endUtc = zonedDateTimeToUtc(input.slotDate, input.endTime, input.timezone);
  const organizerEmail = (input.organizerEmail || DEFAULT_MEETING_EMAIL).toLowerCase();
  const organizerName = escapeIcsText(input.organizerName || 'OptimIQ Consultus');
  const location = input.location?.trim() || 'Zoom (meeting link to follow by email)';

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//OptimIQ Consultus//Zoom Booking Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${input.uid}`,
    `DTSTAMP:${formatUtcStamp(new Date())}`,
    `DTSTART:${formatUtcStamp(startUtc)}`,
    `DTEND:${formatUtcStamp(endUtc)}`,
    `SUMMARY:${escapeIcsText(input.title)}`,
    `DESCRIPTION:${escapeIcsText(input.description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `ORGANIZER;CN=${organizerName}:mailto:${organizerEmail}`,
  ];

  if (input.attendeeEmail) {
    const attendeeName = escapeIcsText(input.attendeeName || input.attendeeEmail);
    lines.push(
      `ATTENDEE;CN=${attendeeName};ROLE=REQ-PARTICIPANT;RSVP=TRUE:mailto:${input.attendeeEmail.toLowerCase()}`
    );
  }

  if (input.location && /^https?:\/\//i.test(input.location.trim())) {
    lines.push(`URL:${input.location.trim()}`);
  }

  lines.push(
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`Reminder: ${input.title}`)}`,
    'TRIGGER:-PT15M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  );

  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Builds a one-click "Add to Google Calendar" URL without any Google API credentials.
 */
export function buildGoogleCalendarUrl(input: {
  title: string;
  slotDate: string;
  startTime: string;
  endTime: string;
  timezone: string;
  description: string;
  location?: string | null;
}): string {
  const startUtc = zonedDateTimeToUtc(input.slotDate, input.startTime, input.timezone);
  const endUtc = zonedDateTimeToUtc(input.slotDate, input.endTime, input.timezone);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: input.title,
    dates: `${formatUtcStamp(startUtc)}/${formatUtcStamp(endUtc)}`,
    details: input.description,
    location: input.location?.trim() || 'Zoom (link to follow by email)',
    ctz: input.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
