import type { Metadata } from 'next';
import { ProtoThankYou } from '@/components/proto/ProtoThankYou';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Message Received.',
  description: 'Contact message received — OptimIQ Consultus.',
  path: '/thank-you-message',
  noIndex: true,
});

export default function ThankYouMessagePage() {
  return <ProtoThankYou kind="message" />;
}
