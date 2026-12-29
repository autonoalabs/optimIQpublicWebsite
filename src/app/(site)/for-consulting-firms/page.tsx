import type { Metadata } from 'next';
import { ProtoFirms } from '@/components/proto/ProtoFirms';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'For Consulting Firms — Grow Bigger Without Hiring More',
  description:
    'Partner with OptimIQ Consultus for pre-qualified mandates and extra verified bench on demand while keeping your brand, clients and way of working.',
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

export default function ForConsultingFirmsPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('firms'), breadcrumbSchema]} />
      <ProtoFirms />
    </>
  );
}
