/**
 * Single configuration file for OptimIQ contact channels & dock integrations.
 * Override via environment variables without editing components.
 */
const DEFAULT_WHATSAPP_BASE =
  (process.env.NEXT_PUBLIC_WHATSAPP_URL || '').trim() || 'https://wa.me/919168772020';

export const DEFAULT_WHATSAPP_MESSAGE_EN =
  'Hello OptimIQ Consultus team, I visited your website and would like to enquire about your advisory services.';

export const DEFAULT_WHATSAPP_MESSAGE_AR =
  'مرحباً فريق OptimIQ Consultus، لقد زرت موقعكم الإلكتروني وأرغب في الاستفسار عن خدماتكم الاستشارية.';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE_EN): string {
  if (!message.trim()) return DEFAULT_WHATSAPP_BASE;
  if (/[?&]text=/i.test(DEFAULT_WHATSAPP_BASE)) return DEFAULT_WHATSAPP_BASE;
  const sep = DEFAULT_WHATSAPP_BASE.includes('?') ? '&' : '?';
  return `${DEFAULT_WHATSAPP_BASE}${sep}text=${encodeURIComponent(message.trim())}`;
}

export const SITE_CONFIG = {
  brandLineEn: 'Proven, Not Polished.',
  brandLineAr: 'مُثبَتٌ بالإنجاز، لا بالمظهر.',
  clientsEmail: 'solutions@optimiqconsultus.com',
  professionalsEmail: 'joinus@optimiqconsultus.com',
  phoneDisplay: '+91 9168772020',
  phoneHref: 'tel:+919168772020',
  whatsappUrl: buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE_EN),
  calendlyZoomUrl: (process.env.NEXT_PUBLIC_CALENDLY_URL || '').trim(),
  workingHoursEn: 'Sunday – Thursday · Gulf Standard Time',
  workingHoursAr: 'الأحد – الخميس · توقيت الخليج',
  regionsEn: 'India · UAE · Saudi Arabia',
  regionsAr: 'الهند · الإمارات · السعودية',
} as const;
