import type { Metadata } from 'next';
import { ProtoThankYou } from '@/components/proto/ProtoThankYou';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Check Your Email.',
  description: 'Consultant application received — OptimIQ Consultus.',
  path: '/thank-you-consultant',
  noIndex: true,
});

export default function ThankYouConsultantPage() {
  return <ProtoThankYou kind="consultant" />;
}
