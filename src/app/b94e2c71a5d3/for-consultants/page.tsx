import type { Metadata } from 'next';
import { ConsultantsClient } from '@/archive/b94e2c71a5d3/components/ConsultantsClient';

export const metadata: Metadata = {
  title: 'For Consultants | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <ConsultantsClient />;
}
