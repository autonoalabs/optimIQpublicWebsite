import type { Metadata } from 'next';
import { ThankYouClient } from '@/archive/b94e2c71a5d3/components/ThankYouClient';

export const metadata: Metadata = {
  title: 'Thank You | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <ThankYouClient />;
}
