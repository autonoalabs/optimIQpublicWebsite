import type { Metadata } from 'next';
import '@/archive/b94e2c71a5d3/archive.css';
import { MotionProvider } from '@/archive/b94e2c71a5d3/components/motion/MotionPrimitives';
import { SiteHeader } from '@/archive/b94e2c71a5d3/components/SiteHeader';
import { SiteFooter } from '@/archive/b94e2c71a5d3/components/SiteFooter';
import { AiAssistantWidget } from '@/archive/b94e2c71a5d3/components/AiAssistantWidget';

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
      <div className="archive-b94e2c71a5d3 min-h-screen flex flex-col selection:bg-[#7BD5C2] selection:text-[#061A17]">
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
