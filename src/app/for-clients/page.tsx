import type { Metadata } from 'next';
import { ClientsClient } from '@/components/ClientsClient';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'For Clients — Hire Verified Consultants & Strategic Advisors',
  description:
    'Get pre-evaluated consultants, strategic advisors, and project managers without big-firm overhead. Calculate your project value retained and submit your mandate.',
  path: '/for-clients',
  keywords: ['hire verified consultants', 'strategic advisor GCC', 'PMO lead Saudi Arabia UAE'],
});

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does OptimIQ verify experts before shortlisting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every practitioner passes three independent checks: domain knowledge validation, behavioural and judgement evaluation, and direct verification calls with past client sponsors.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast can we receive a shortlist?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We respond within 1 business day and deliver a curated shortlist of pre-evaluated specialists within days.',
      },
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'For Clients', item: `${SITE_URL}/for-clients` },
  ],
};

export default function ForClientsPage() {
  return (
    <>
      <JsonLd data={[faqSchema, breadcrumbSchema]} />
      <ClientsClient />
    </>
  );
}
