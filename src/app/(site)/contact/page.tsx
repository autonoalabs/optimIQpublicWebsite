import type { Metadata } from 'next';
import { ProtoContact } from '@/components/proto/ProtoContact';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact OptimIQ Consultus — India, UAE & Saudi Arabia',
  description:
    'Reach OptimIQ Consultus for client mandates, consultant applications or firm partnerships across the GCC. Replies within 1 business day.',
  path: '/contact',
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('contact'), breadcrumbSchema]} />
      <ProtoContact />
    </>
  );
}
