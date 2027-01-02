import type { Metadata } from 'next';
import { ProtoFirms } from '@/components/proto/ProtoFirms';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Partner as a Boutique Consulting Firm',
  description:
    'Access pre-qualified GCC mandates and verified bench capacity on demand while keeping your brand, clients and way of working intact.',
  path: '/for-consulting-firms',
  keywords: ['boutique consulting firm growth', 'on-demand consulting bench', 'GCC advisory partner'],
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'For Consulting Firms', item: `${SITE_URL}/for-consulting-firms` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Boutique Consulting Firm Partnerships',
  provider: { '@type': 'Organization', name: 'OptimIQ Consultus', url: SITE_URL },
  serviceType: 'Verified Consulting Bench & Mandate Partnerships',
  areaServed: ['Saudi Arabia', 'United Arab Emirates', 'GCC'],
  description:
    'Pre-qualified mandates and on-demand verified specialists for boutique consulting firms keeping full brand ownership.',
};

export default function ForConsultingFirmsPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('firms'), breadcrumbSchema, serviceSchema]} />
      <ProtoFirms />
    </>
  );
}
