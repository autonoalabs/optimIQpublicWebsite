import type { Metadata } from 'next';
import { ProtoCalculators } from '@/components/proto/ProtoCalculators';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Consulting Value Calculators',
  description:
    'Estimate what your project could keep, what your expertise could earn and what your consulting firm could win back with OptimIQ.',
  path: '/calculators',
  keywords: ['consulting fee calculator', 'GCC advisory savings calculator'],
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Value Calculators', item: `${SITE_URL}/calculators` },
  ],
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'OptimIQ Consulting Value Calculators',
  url: `${SITE_URL}/calculators`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('calculators'), breadcrumbSchema, appSchema]} />
      <ProtoCalculators />
    </>
  );
}
