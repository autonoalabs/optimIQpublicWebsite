import type { Metadata } from 'next';
import { FirmsClient } from '@/components/FirmsClient';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'For Consulting Firms — Scale Delivery & Win Larger Mandates',
  description:
    'Partner with OptimIQ Consultus to receive qualified client mandates and access pre-evaluated consultants on demand without adding permanent payroll.',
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
      <FirmsClient />
    </>
  );
}
