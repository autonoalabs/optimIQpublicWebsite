import type { Metadata } from 'next';
import { ProtoConsultants } from '@/components/proto/ProtoConsultants';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'For Consultants, Strategic Advisors & Project Managers',
  description:
    'Join OptimIQ Consultus as a verified consultant, strategic advisor or project manager. Let your real results speak first and reach mandates that are not advertised publicly.',
  path: '/for-consultants',
  keywords: ['independent consultant network', 'GCC advisory mandates', 'OptimIQ Certified'],
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'For Consultants', item: `${SITE_URL}/for-consultants` },
  ],
};

export default function ForConsultantsPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('consultants'), breadcrumbSchema]} />
      <ProtoConsultants />
    </>
  );
}
