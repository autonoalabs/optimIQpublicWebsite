import type { Metadata } from 'next';
import { ProtoThankYou } from '@/components/proto/ProtoThankYou';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Thank You for Registering.',
  description: 'Consulting firm partnership enquiry received — OptimIQ Consultus.',
  path: '/thank-you-firm',
  noIndex: true,
});

export default function ThankYouFirmPage() {
  return <ProtoThankYou kind="firm" />;
}
