import type { Metadata, Viewport } from 'next';
import { Newsreader, Manrope, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { RuntimeConfigProvider } from '@/context/RuntimeConfigContext';
import { getSafeMembersPortalLoginUrlForUi } from '@/lib/env';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, isProductionIndexingEnabled } from '@/lib/seo';

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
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

export const viewport: Viewport = {
  themeColor: '#061A17',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'OptimIQ Consultus — Proven, Not Polished',
    template: '%s | OptimIQ Consultus',
  },
  description:
    'OptimIQ Consultus connects GCC and global organizations with pre-evaluated consultants, strategic advisors, project managers and boutique consulting firms.',
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/icon',
    shortcut: '/icon',
    apple: '/apple-icon',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_GB',
    alternateLocale: ['ar_AE', 'ar_SA'],
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/opengraph-image'],
  },
  robots: isProductionIndexingEnabled()
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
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
        <RuntimeConfigProvider membersPortalLoginUrl={membersPortalLoginUrl}>
          <LanguageProvider>{children}</LanguageProvider>
        </RuntimeConfigProvider>
      </body>
    </html>
  );
}
