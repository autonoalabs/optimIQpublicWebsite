import type { Metadata } from 'next';
import { PrivacyPolicyView } from '@/components/proto/ProtoLegal';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy notice draft for OptimIQ Consultus.',
  path: '/privacy',
  noIndex: true,
});

export default function PrivacyPage() {
  return <PrivacyPolicyView />;
}
