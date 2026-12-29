/**
 * Single configuration file for OptimIQ contact channels & dock integrations.
 * Override via environment variables without editing components.
 */
export const SITE_CONFIG = {
  brandLineEn: 'Proven, Not Polished.',
  brandLineAr: 'مُثبَتٌ بالإنجاز، لا بالمظهر.',
  clientsEmail: 'solutions@optimiqconsultus.com',
  professionalsEmail: 'joinus@optimiqconsultus.com',
  phoneDisplay: '+91 9168772020',
  phoneHref: 'tel:+919168772020',
  whatsappUrl:
    (process.env.NEXT_PUBLIC_WHATSAPP_URL || '').trim() || 'https://wa.me/919168772020',
  calendlyZoomUrl: (process.env.NEXT_PUBLIC_CALENDLY_URL || '').trim(),
  workingHoursEn: 'Sunday – Thursday · Gulf Standard Time',
  workingHoursAr: 'الأحد – الخميس · توقيت الخليج',
  regionsEn: 'India · UAE · Saudi Arabia',
  regionsAr: 'الهند · الإمارات · السعودية',
} as const;
