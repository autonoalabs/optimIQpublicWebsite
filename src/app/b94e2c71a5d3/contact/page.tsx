import type { Metadata } from 'next';
import { ContactClient } from '@/archive/b94e2c71a5d3/components/ContactClient';

export const metadata: Metadata = {
  title: 'Contact OptimIQ Consultus | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <ContactClient />;
}
