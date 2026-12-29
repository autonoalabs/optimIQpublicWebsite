import type { Metadata } from 'next';
import { CertifiedClient } from '@/archive/b94e2c71a5d3/components/CertifiedClient';

export const metadata: Metadata = {
  title: 'OptimIQ Certified | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <CertifiedClient />;
}
