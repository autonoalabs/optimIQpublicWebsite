import type { Metadata } from 'next';
import { Newsreader, Manrope, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { RuntimeConfigProvider } from '@/context/RuntimeConfigContext';
import { MotionProvider } from '@/components/motion/MotionPrimitives';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { AiAssistantWidget } from '@/components/AiAssistantWidget';
import { JsonLd } from '@/components/JsonLd';
import { getSafeMembersPortalLoginUrlForUi } from '@/lib/env';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'OptimIQ Consultus — Proven, Not Polished | Global Advisory & Executive Network',
    template: '%s | OptimIQ Consultus',
  },
  description:
    'OptimIQ Consultus connects GCC and global organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.',
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    alternateLocale: ['ar_AE', 'ar_SA'],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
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
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'OptimIQ Consultus',
  url: SITE_URL,
  slogan: 'Proven, Not Polished.',
  description:
    'Global advisory & executive network connecting GCC and international organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.',
  areaServed: ['SA', 'AE', 'IN', 'GB', 'US'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      email: 'Solutions@optimiqconsultus.com',
      telephone: '+91-9168772020',
      contactType: 'sales',
      availableLanguage: ['English', 'Arabic'],
    },
    {
      '@type': 'ContactPoint',
      email: 'Joinus@optimiqconsultus.com',
      contactType: 'recruitment',
      availableLanguage: ['English', 'Arabic'],
    },
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'OptimIQ Consultus',
  url: SITE_URL,
  inLanguage: ['en', 'ar'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const membersPortalLoginUrl = getSafeMembersPortalLoginUrlForUi();

  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="teal"
      className={`${newsreader.variable} ${manrope.variable} ${plexMono.variable} ${ibmArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col selection:bg-[#7BD5C2] selection:text-[#061A17]">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <MotionProvider>
          <RuntimeConfigProvider membersPortalLoginUrl={membersPortalLoginUrl}>
            <LanguageProvider>
              <SiteHeader />
              <main id="app-main" className="flex-grow relative z-0">
                {children}
              </main>
              <SiteFooter />
              <AiAssistantWidget />
            </LanguageProvider>
          </RuntimeConfigProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
