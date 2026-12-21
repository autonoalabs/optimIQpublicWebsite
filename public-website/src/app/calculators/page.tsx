import type { Metadata } from 'next';
import { CalculatorsHubClient } from '@/components/CalculatorsHubClient';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interactive Value, Earnings & Firm Win-Back Calculators',
  description:
    'Calculate client consulting value retained, practitioner annual earnings upside, or boutique consulting firm revenue recovery.',
  path: '/calculators',
});

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema('calculators')} />
      <CalculatorsHubClient />
    </>
  );
}
