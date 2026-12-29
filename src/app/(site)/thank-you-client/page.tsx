import type { Metadata } from 'next';
import { ProtoThankYou } from '@/components/proto/ProtoThankYou';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Thank You. We're On It.",
  description: 'Client requirement received — OptimIQ Consultus.',
  path: '/thank-you-client',
  noIndex: true,
});

export default function ThankYouClientPage() {
  return <ProtoThankYou kind="client" />;
}
