import type { Metadata } from 'next';
import { HomeClient } from '@/archive/b94e2c71a5d3/components/HomeClient';

export const metadata: Metadata = {
  title: 'OptimIQ Consultus — Proof Before Promises | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <HomeClient />;
}
