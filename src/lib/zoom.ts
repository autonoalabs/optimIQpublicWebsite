import { DEFAULT_MEETING_EMAIL } from '@/lib/ics';

export interface ZoomMeetingInput {
  topic: string;
  slotDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM:SS or HH:MM
  durationMinutes: number;
  timezone: string;
  agenda?: string;
}

export interface ZoomMeetingResult {
  mode: 'zoom-api' | 'default-link' | 'manual-pending';
  meetingId: string | null;
  joinUrl: string | null;
  startUrl: string | null;
  password: string | null;
}

interface CachedToken {
  accessToken: string;
  expiresAt: number;
}

let cachedToken: CachedToken | null = null;

export function isZoomApiConfigured(): boolean {
  return Boolean(
    process.env.ZOOM_ACCOUNT_ID?.trim() &&
      process.env.ZOOM_CLIENT_ID?.trim() &&
      process.env.ZOOM_CLIENT_SECRET?.trim()
  );
}

async function getZoomAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.accessToken;
  }

  const accountId = process.env.ZOOM_ACCOUNT_ID!.trim();
  const clientId = process.env.ZOOM_CLIENT_ID!.trim();
  const clientSecret = process.env.ZOOM_CLIENT_SECRET!.trim();
  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const url = `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${encodeURIComponent(
    accountId
  )}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Basic ${basicAuth}` },
    cache: 'no-store',
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Zoom OAuth failed (${res.status}): ${body.slice(0, 200)}`);
  }

  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) {
    throw new Error('Zoom OAuth response did not include access_token');
  }

  cachedToken = {
    accessToken: data.access_token,
    expiresAt: Date.now() + Math.max(60, Number(data.expires_in || 3600)) * 1000,
  };
  return cachedToken.accessToken;
}

/**
 * Creates a scheduled Zoom meeting via Server-to-Server OAuth when ZOOM_* vars are set.
 * Otherwise falls back cleanly to ZOOM_DEFAULT_JOIN_URL or manual email follow-up.
 */
export async function createZoomMeeting(input: ZoomMeetingInput): Promise<ZoomMeetingResult> {
  if (!isZoomApiConfigured()) {
    const defaultJoinUrl = process.env.ZOOM_DEFAULT_JOIN_URL?.trim() || null;
    return {
      mode: defaultJoinUrl ? 'default-link' : 'manual-pending',
      meetingId: null,
      joinUrl: defaultJoinUrl,
      startUrl: null,
      password: null,
    };
  }

  try {
    const token = await getZoomAccessToken();
    const userId = encodeURIComponent(process.env.ZOOM_USER_ID?.trim() || DEFAULT_MEETING_EMAIL);
    const hhmmss = input.startTime.length === 5 ? `${input.startTime}:00` : input.startTime.slice(0, 8);

    const res = await fetch(`https://api.zoom.us/v2/users/${userId}/meetings`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic: input.topic,
        type: 2, // Scheduled meeting
        start_time: `${input.slotDate}T${hhmmss}`,
        duration: input.durationMinutes,
        timezone: input.timezone,
        agenda: input.agenda || 'OptimIQ Consultus 20-minute introduction call.',
        settings: {
          waiting_room: true,
          join_before_host: false,
          host_video: true,
          participant_video: true,
          mute_upon_entry: false,
          auto_recording: 'none',
        },
      }),
      cache: 'no-store',
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`Zoom meeting creation failed (${res.status}): ${body.slice(0, 240)}`);
    }

    const data = (await res.json()) as {
      id?: number | string;
      join_url?: string;
      start_url?: string;
      password?: string;
    };

    return {
      mode: 'zoom-api',
      meetingId: data.id ? String(data.id) : null,
      joinUrl: data.join_url || null,
      startUrl: data.start_url || null,
      password: data.password || null,
    };
  } catch (error) {
    console.error('Zoom API error — falling back to manual link:', error);
    const defaultJoinUrl = process.env.ZOOM_DEFAULT_JOIN_URL?.trim() || null;
    return {
      mode: defaultJoinUrl ? 'default-link' : 'manual-pending',
      meetingId: null,
      joinUrl: defaultJoinUrl,
      startUrl: null,
      password: null,
    };
  }
}
