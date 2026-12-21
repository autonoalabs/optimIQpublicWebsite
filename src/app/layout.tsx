import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { AiAssistantWidget } from '@/components/AiAssistantWidget';
import { JsonLd } from '@/components/JsonLd';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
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
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="teal"
      className={`${jakarta.variable} ${inter.variable} ${ibmArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col selection:bg-[#7BD5C2] selection:text-[#0C2E2A]">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <LanguageProvider>
          <SiteHeader />
          <main id="app-main" className="flex-grow relative z-0">
            {children}
          </main>
          <SiteFooter />
          <AiAssistantWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
