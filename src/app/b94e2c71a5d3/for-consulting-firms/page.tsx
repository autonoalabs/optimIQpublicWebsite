import type { Metadata } from 'next';
import { FirmsClient } from '@/archive/b94e2c71a5d3/components/FirmsClient';

export const metadata: Metadata = {
  title: 'For Consulting Firms | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <FirmsClient />;
}
