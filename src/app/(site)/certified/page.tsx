import type { Metadata } from 'next';
import { ProtoCertified } from '@/components/proto/ProtoCertified';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/data/faqs';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OptimIQ Certified — Earned, Not Claimed',
  description:
    'Explore the OptimIQ Certified four-stage evaluation and four levels: Associate, Professional, Senior Practitioner and Principal.',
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

const credentialSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalCredential',
  name: 'OptimIQ Certified',
  credentialCategory: 'Professional Certification',
  description:
    'Independent four-stage evaluation covering credentials, expertise, experience and client-confirmed delivered results across four practitioner levels.',
  recognizedBy: { '@type': 'Organization', name: 'OptimIQ Consultus', url: SITE_URL },
};

export default function CertifiedPage() {
  return (
    <>
      <JsonLd data={[buildFaqSchema('certified'), breadcrumbSchema, credentialSchema]} />
      <ProtoCertified />
    </>
  );
}
