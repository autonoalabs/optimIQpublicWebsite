import type { Metadata } from 'next';
import { ProtoClients } from '@/components/proto/ProtoClients';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Hire Verified Consultants in the GCC',
  description:
    'Skip CV guesswork. Meet pre-evaluated consultants, strategic advisors and PMO leads without big-firm overhead. Estimate your savings today.',
  path: '/for-clients',
  keywords: ['hire verified consultants', 'strategic advisor GCC', 'PMO lead Saudi Arabia UAE'],
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'For Clients', item: `${SITE_URL}/for-clients` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Client Advisory & Expert Shortlisting',
  provider: { '@type': 'Organization', name: 'OptimIQ Consultus', url: SITE_URL },
  serviceType: 'Verified Management Consultants & Interim Advisors',
  areaServed: ['Saudi Arabia', 'United Arab Emirates', 'GCC'],
  description:
    'Matched shortlists of independently evaluated consultants, strategic advisors and project managers for GCC and global mandates.',
};

export default function ForClientsPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('clients'), breadcrumbSchema, serviceSchema]} />
      <ProtoClients />
    </>
  );
}
