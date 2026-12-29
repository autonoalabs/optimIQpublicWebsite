import type { Metadata } from 'next';
import { ProtoCalculators } from '@/components/proto/ProtoCalculators';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Value Calculators — Clients, Consultants & Consulting Firms',
  description:
    'See what your project could keep, what your experience could earn and what your firm could win back with OptimIQ Consultus.',
  path: '/calculators',
});

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema('calculators')} />
      <ProtoCalculators />
    </>
  );
}
