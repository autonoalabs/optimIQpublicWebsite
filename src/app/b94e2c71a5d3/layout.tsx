import type { Metadata } from 'next';
import { Newsreader, Manrope, IBM_Plex_Mono } from 'next/font/google';
import '@/archive/b94e2c71a5d3/archive.css';
import { MotionProvider } from '@/archive/b94e2c71a5d3/components/motion/MotionPrimitives';
import { SiteHeader } from '@/archive/b94e2c71a5d3/components/SiteHeader';
import { SiteFooter } from '@/archive/b94e2c71a5d3/components/SiteFooter';
import { AiAssistantWidget } from '@/archive/b94e2c71a5d3/components/AiAssistantWidget';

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

export const metadata: Metadata = {
  title: {
    default: 'OptimIQ Consultus — Archive Snapshot (b94e2c71a5d3)',
    template: '%s | OptimIQ Consultus (Archive)',
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <div
        className={`archive-b94e2c71a5d3 ${newsreader.variable} ${manrope.variable} ${plexMono.variable} min-h-screen flex flex-col selection:bg-[#7BD5C2] selection:text-[#061A17]`}
      >
        <SiteHeader />
        <main id="app-main" className="flex-grow relative z-0">
          {children}
        </main>
        <SiteFooter />
        <AiAssistantWidget />
      </div>
    </MotionProvider>
  );
}
