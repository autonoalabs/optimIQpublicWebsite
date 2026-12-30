import { zonedDateTimeToUtc } from '@/lib/ics';

export interface TeamsMeetingInput {
  topic: string;
  slotDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM or HH:MM:SS
  endTime: string; // HH:MM or HH:MM:SS
  timezone: string;
}

export interface TeamsMeetingResult {
  mode: 'teams-api' | 'default-link' | 'manual-pending';
  meetingId: string | null;
  joinUrl: string | null;
  startUrl: string | null;
  password: string | null;
}

interface CachedToken {
  accessToken: string;
  expiresAt: number;
}

let cachedTeamsToken: CachedToken | null = null;

export function isTeamsApiConfigured(): boolean {
  return Boolean(
    process.env.TEAMS_TENANT_ID?.trim() &&
      process.env.TEAMS_CLIENT_ID?.trim() &&
      process.env.TEAMS_CLIENT_SECRET?.trim() &&
      process.env.TEAMS_USER_ID?.trim()
  );
}

async function getGraphAccessToken(): Promise<string> {
  if (cachedTeamsToken && Date.now() < cachedTeamsToken.expiresAt - 60_000) {
    return cachedTeamsToken.accessToken;
  }

  const tenantId = process.env.TEAMS_TENANT_ID!.trim();
  const clientId = process.env.TEAMS_CLIENT_ID!.trim();
  const clientSecret = process.env.TEAMS_CLIENT_SECRET!.trim();

  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
    scope: 'https://graph.microsoft.com/.default',
  });

  const res = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Microsoft Graph OAuth failed (${res.status}): ${text.slice(0, 200)}`);
  }

  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) {
    throw new Error('Microsoft Graph OAuth response missing access_token');
  }

  cachedTeamsToken = {
    accessToken: data.access_token,
    expiresAt: Date.now() + Math.max(60, Number(data.expires_in || 3600)) * 1000,
  };
  return cachedTeamsToken.accessToken;
}

/**
 * Creates a Microsoft Teams online meeting via Microsoft Graph API using Entra ID
 * client credentials (`OnlineMeetings.ReadWrite.All` + Teams application access policy).
 * Falls back cleanly to TEAMS_DEFAULT_JOIN_URL or manual email follow-up.
 */
export async function createTeamsMeeting(input: TeamsMeetingInput): Promise<TeamsMeetingResult> {
  if (!isTeamsApiConfigured()) {
    const defaultJoinUrl = process.env.TEAMS_DEFAULT_JOIN_URL?.trim() || null;
    return {
      mode: defaultJoinUrl ? 'default-link' : 'manual-pending',
      meetingId: null,
      joinUrl: defaultJoinUrl,
      startUrl: null,
      password: null,
    };
  }

  try {
    const token = await getGraphAccessToken();
    const userId = encodeURIComponent(process.env.TEAMS_USER_ID!.trim());
    const startUtc = zonedDateTimeToUtc(input.slotDate, input.startTime, input.timezone);
    const endUtc = zonedDateTimeToUtc(input.slotDate, input.endTime, input.timezone);

    const res = await fetch(
      `https://graph.microsoft.com/v1.0/users/${userId}/onlineMeetings`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          startDateTime: startUtc.toISOString(),
          endDateTime: endUtc.toISOString(),
          subject: input.topic,
          lobbyBypassSettings: { scope: 'organizer', isDialInBypassEnabled: false },
        }),
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Microsoft Teams meeting creation failed (${res.status}): ${text.slice(0, 240)}`);
    }

    const data = (await res.json()) as {
      id?: string;
      joinWebUrl?: string;
      joinInformation?: { content?: string };
    };

    return {
      mode: 'teams-api',
      meetingId: data.id || null,
      joinUrl: data.joinWebUrl || null,
      startUrl: null,
      password: null,
    };
  } catch (error) {
    console.error('MS Teams API error — falling back to default/manual link:', error);
    const defaultJoinUrl = process.env.TEAMS_DEFAULT_JOIN_URL?.trim() || null;
    return {
      mode: defaultJoinUrl ? 'default-link' : 'manual-pending',
      meetingId: null,
      joinUrl: defaultJoinUrl,
      startUrl: null,
      password: null,
    };
  }
}
