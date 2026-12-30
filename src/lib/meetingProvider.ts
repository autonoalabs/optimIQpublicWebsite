import { createTeamsMeeting, isTeamsApiConfigured } from '@/lib/teams';
import { createZoomMeeting, isZoomApiConfigured } from '@/lib/zoom';

export type BookingProvider = 'zoom' | 'teams' | 'calendly';

export interface UnifiedMeetingResult {
  provider: BookingProvider;
  mode: 'zoom-api' | 'teams-api' | 'default-link' | 'manual-pending';
  meetingId: string | null;
  joinUrl: string | null;
  startUrl: string | null;
  password: string | null;
}

/**
 * Validates that a Calendly scheduling URL is strictly HTTPS on calendly.com.
 */
export function getValidatedCalendlyUrl(): string | null {
  const raw = (process.env.CALENDLY_EVENT_URL || '').trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (host !== 'calendly.com' && host !== 'www.calendly.com') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Runtime provider switcher (`BOOKING_PROVIDER=zoom | teams | calendly | auto`).
 * No rebuild required — restart server after updating env vars.
 */
export function resolveBookingProvider(): BookingProvider {
  const raw = (process.env.BOOKING_PROVIDER || 'auto').trim().toLowerCase();
  if (raw === 'zoom') return 'zoom';
  if (raw === 'teams' || raw === 'ms_teams' || raw === 'msteams') return 'teams';
  if (raw === 'calendly') return 'calendly';

  // 'auto': pick first provider with full live credentials configured
  if (isZoomApiConfigured()) return 'zoom';
  if (isTeamsApiConfigured()) return 'teams';
  if (getValidatedCalendlyUrl()) return 'calendly';
  return 'zoom'; // Default built-in weekend calendar in manual-pending mode
}

export function isProviderFullyConfigured(provider: BookingProvider): boolean {
  if (provider === 'zoom') return isZoomApiConfigured();
  if (provider === 'teams') return isTeamsApiConfigured();
  return Boolean(getValidatedCalendlyUrl());
}

export function getProviderLabel(
  provider: BookingProvider,
  language: 'en' | 'ar' = 'en'
): string {
  if (provider === 'teams') {
    return language === 'ar' ? 'Microsoft Teams' : 'Microsoft Teams';
  }
  if (provider === 'calendly') {
    return 'Calendly';
  }
  return 'Zoom';
}

export async function createMeetingForProvider(
  provider: BookingProvider,
  input: {
    topic: string;
    slotDate: string;
    startTime: string;
    endTime: string;
    durationMinutes: number;
    timezone: string;
    agenda?: string;
  }
): Promise<UnifiedMeetingResult> {
  if (provider === 'teams') {
    const res = await createTeamsMeeting({
      topic: input.topic,
      slotDate: input.slotDate,
      startTime: input.startTime,
      endTime: input.endTime,
      timezone: input.timezone,
    });
    return { provider: 'teams', ...res };
  }

  const res = await createZoomMeeting({
    topic: input.topic,
    slotDate: input.slotDate,
    startTime: input.startTime,
    durationMinutes: input.durationMinutes,
    timezone: input.timezone,
    agenda: input.agenda,
  });
  return { provider: 'zoom', ...res };
}
