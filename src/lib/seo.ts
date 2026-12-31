import type { Metadata } from 'next';
import { inferMembersPortalLoginUrlFromHost } from '@/lib/env';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.NODE_ENV === 'production'
    ? 'https://optimiqconsultus.com'
    : 'http://localhost:3000')
).replace(/\/$/, '');
export const SITE_NAME = 'OptimIQ Consultus';

/**
 * Returns true only when serving the real production domain (never dev/staging/local).
 * Prevents search engines from indexing dev.optimiqconsultus.com as duplicate content.
 */
export function isProductionIndexingEnabled(): boolean {
  const appEnv = (process.env.APP_ENV || '').trim().toLowerCase();
  if (appEnv === 'local' || appEnv === 'dev' || appEnv === 'development' || appEnv === 'staging') {
    return false;
  }
  try {
    const host = new URL(SITE_URL).hostname.toLowerCase();
    return host === 'optimiqconsultus.com' || host === 'www.optimiqconsultus.com';
  } catch {
    return false;
  }
}

export const DEFAULT_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'OptimIQ Consultus — Proven, Not Polished',
};

function resolveInitialMembersPortalLoginUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_MEMBERS_LOGIN_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, '');
  try {
    const inferred = inferMembersPortalLoginUrlFromHost(new URL(SITE_URL).hostname);
    if (inferred) return inferred;
  } catch {
    // Fall through below
  }
  return process.env.NODE_ENV === 'production' ? '/contact' : 'http://localhost:3001/login';
}

export const MEMBERS_PORTAL_LOGIN_URL = resolveInitialMembersPortalLoginUrl();

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoInput): Metadata {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const defaultKeywords = [
    'OptimIQ Consultus',
    'GCC consulting network',
    'verified consultants',
    'strategic advisors',
    'project managers',
    'boutique consulting firms',
    'Saudi Arabia consulting',
    'UAE consulting',
    'India consulting',
    'executive advisory',
  ];

  const shouldNoIndex = noIndex || !isProductionIndexingEnabled();
  const titleField: Metadata['title'] = title.includes(SITE_NAME) ? { absolute: title } : title;

  return {
    title: titleField,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': canonicalUrl,
        'ar': `${canonicalUrl}?lang=ar`,
        'x-default': canonicalUrl,
      },
    },
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      locale: 'en_GB',
      alternateLocale: ['ar_AE', 'ar_SA'],
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/opengraph-image'],
    },
  };
}
