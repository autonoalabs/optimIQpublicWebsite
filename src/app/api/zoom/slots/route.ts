import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/security';
import { listUpcomingZoomSlots } from '@/lib/zoomSlots';
import {
  getProviderLabel,
  getValidatedCalendlyUrl,
  isProviderFullyConfigured,
  resolveBookingProvider,
} from '@/lib/meetingProvider';

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`zoom:slots:${ip}`, 60, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please wait a moment.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  try {
    const provider = resolveBookingProvider();
    const providerLabel = getProviderLabel(provider);
    const providerConfigured = isProviderFullyConfigured(provider);

    if (provider === 'calendly') {
      const calendlyUrl = getValidatedCalendlyUrl();
      if (calendlyUrl) {
        return NextResponse.json(
          {
            ok: true,
            provider,
            providerLabel,
            providerConfigured: true,
            calendlyUrl,
            zoomConfigured: false,
            slots: [],
            nextAvailableSlot: null,
          },
          {
            status: 200,
            headers: { 'Cache-Control': 'no-store' },
          }
        );
      }
    }

    // Zoom / Microsoft Teams / unconfigured Calendly fallback: use built-in weekend slot calendar
    const effectiveProvider = provider === 'calendly' ? 'zoom' : provider;
    const { slots, nextAvailableSlot } = await listUpcomingZoomSlots();
    return NextResponse.json(
      {
        ok: true,
        provider: effectiveProvider,
        providerLabel: getProviderLabel(effectiveProvider),
        providerConfigured: isProviderFullyConfigured(effectiveProvider),
        calendlyUrl: null,
        zoomConfigured: providerConfigured && effectiveProvider === 'zoom',
        slots,
        nextAvailableSlot,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (error) {
    console.error('Failed to load meeting slots:', error);
    return NextResponse.json(
      { ok: false, error: 'Unable to load available call slots right now.' },
      { status: 500 }
    );
  }
}
