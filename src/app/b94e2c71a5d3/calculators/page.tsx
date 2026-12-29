import type { Metadata } from 'next';
import { CalculatorsHubClient } from '@/archive/b94e2c71a5d3/components/CalculatorsHubClient';

export const metadata: Metadata = {
  title: 'Calculators | Archive Snapshot',
  robots: { index: false, follow: false },
};

export default function ArchivePage() {
  return <CalculatorsHubClient />;
}
