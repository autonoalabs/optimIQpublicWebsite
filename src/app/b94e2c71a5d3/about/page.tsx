import type { Metadata } from 'next';
import { AboutClient } from '@/archive/b94e2c71a5d3/components/AboutClient';

export const metadata: Metadata = {
  title: 'About OptimIQ Consultus | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <AboutClient />;
}
