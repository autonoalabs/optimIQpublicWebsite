import type { Metadata } from 'next';
import { CalculatorsHubClient } from '@/components/CalculatorsHubClient';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interactive Value, Earnings & Firm Win-Back Calculators',
  description:
    'Calculate client consulting value retained, practitioner annual earnings upside, or boutique consulting firm revenue recovery.',
  path: '/calculators',
});

export default function CalculatorsPage() {
  return <CalculatorsHubClient />;
}
