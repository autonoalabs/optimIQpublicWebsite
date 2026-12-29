import type { Metadata } from 'next';
import { ClientsClient } from '@/archive/b94e2c71a5d3/components/ClientsClient';

export const metadata: Metadata = {
  title: 'For Clients | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <ClientsClient />;
}
