import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.NODE_ENV === 'production'
    ? 'https://optimiqconsultus.com'
    : 'http://localhost:3000')
).replace(/\/$/, '');
export const SITE_NAME = 'OptimIQ Consultus';
export const MEMBERS_PORTAL_LOGIN_URL = (
  process.env.NEXT_PUBLIC_MEMBERS_LOGIN_URL?.trim() ||
  (process.env.NODE_ENV === 'production' ? '/contact' : 'http://localhost:3001/login')
).replace(/\/$/, '');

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

  return {
    title,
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
    robots: noIndex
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
      locale: 'en_US',
      alternateLocale: ['ar_AE', 'ar_SA'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
