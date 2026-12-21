import type { Metadata } from 'next';
import { AboutClient } from '@/components/AboutClient';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About OptimIQ Consultus — Global Advisory & Executive Network',
  description:
    'Learn about OptimIQ Consultus, our Nine Arc Rise standard, and our regional presence across India, UAE, and Saudi Arabia.',
  path: '/about',
});

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('about'), breadcrumbSchema]} />
      <AboutClient />
    </>
  );
}
