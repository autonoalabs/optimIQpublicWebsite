import type { Metadata } from 'next';
import { ProtoHome } from '@/components/proto/ProtoHome';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OptimIQ Consultus — Verified GCC Consultants & Advisory',
  description:
    'Hire pre-evaluated GCC consultants, strategic advisors, project managers and boutique firms — proven by real client results, not CVs.',
  path: '/',
  keywords: ['executive advisory network', 'verified consultants GCC', 'Saudi Arabia consulting'],
});

const homeStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Verified Advisory & Expert Shortlisting',
    provider: { '@type': 'Organization', name: 'OptimIQ Consultus', url: SITE_URL },
    serviceType: 'Management Consulting & Expert Network',
    areaServed: ['Saudi Arabia', 'United Arab Emirates', 'GCC'],
    description:
      'Independent evaluation and shortlisting of consultants, strategic advisors, project managers and boutique consulting firms.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'OptimIQ Consultus — Proven, Not Polished (60 Seconds)',
    description:
      'Why delivered results beat polished CVs across consulting, strategic advisory and programme delivery.',
    thumbnailUrl: `${SITE_URL}/prototype/poster.jpg`,
    contentUrl: `${SITE_URL}/prototype/film.mp4`,
    uploadDate: '2026-12-01',
    duration: 'PT1M',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <ProtoHome />
    </>
  );
}
