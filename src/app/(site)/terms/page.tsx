import type { Metadata } from 'next';
import { TermsView } from '@/components/proto/ProtoLegal';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use',
  description: 'Terms of use draft for OptimIQ Consultus.',
  path: '/terms',
  noIndex: true,
});

export default function TermsPage() {
  return <TermsView />;
}
