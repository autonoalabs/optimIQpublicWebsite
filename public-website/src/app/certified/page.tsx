import type { Metadata } from 'next';
import { CertifiedClient } from '@/components/CertifiedClient';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OptimIQ Certified — Earned, Not Claimed',
  description:
    'Discover the OptimIQ Certified 3-stage verification standard and four practitioner tiers: Associate, Professional, Senior Practitioner, and Principal.',
  path: '/certified',
  keywords: ['OptimIQ Certified', 'verified consultant credential', 'executive vetting standard'],
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'OptimIQ Certified', item: `${SITE_URL}/certified` },
  ],
};

export default function CertifiedPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('certified'), breadcrumbSchema]} />
      <CertifiedClient />
    </>
  );
}
