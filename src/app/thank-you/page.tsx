import type { Metadata } from 'next';
import { ThankYouClient } from '@/components/ThankYouClient';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Thank You',
  description: 'Submission confirmation — OptimIQ Consultus.',
  path: '/thank-you',
  noIndex: true,
});

export default function ThankYouPage() {
  return <ThankYouClient />;
}
