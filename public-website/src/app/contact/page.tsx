import type { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact OptimIQ Consultus — India, UAE & Saudi Arabia',
  description:
    'Contact OptimIQ Consultus for executive consulting mandates, practitioner applications, or boutique firm partnerships. We reply within 1 business day.',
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
      <ContactClient />
    </>
  );
}
