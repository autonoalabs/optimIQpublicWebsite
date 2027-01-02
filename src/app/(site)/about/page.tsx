import type { Metadata } from 'next';
import { ProtoAbout } from '@/components/proto/ProtoAbout';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About OptimIQ Consultus — Built for Decisions That Matter',
  description:
    'Discover why OptimIQ Consultus built a proof-first advisory network across Saudi Arabia, the UAE, India and the wider GCC.',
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
      <ProtoAbout />
    </>
  );
}
