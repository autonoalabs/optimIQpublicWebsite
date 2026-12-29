import type { Metadata } from 'next';
import { ProtoClients } from '@/components/proto/ProtoClients';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'For Clients — Hire Verified Consultants & Strategic Advisors',
  description:
    'Get pre-evaluated consultants, strategic advisors and project managers without big-firm overhead. Estimate the value your project could keep and share your requirement.',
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

export default function ForClientsPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('clients'), breadcrumbSchema]} />
      <ProtoClients />
    </>
  );
}
