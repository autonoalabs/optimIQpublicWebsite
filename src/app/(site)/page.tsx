import type { Metadata } from 'next';
import { ProtoHome } from '@/components/proto/ProtoHome';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OptimIQ Consultus — Proven, Not Polished',
  description:
    'A global advisory network connecting GCC and international organizations with verified consultants, strategic advisors, project managers and boutique firms.',
  path: '/',
  keywords: ['executive advisory network', 'verified consultants', 'GCC transformation'],
});

export default function HomePage() {
  return <ProtoHome />;
}
