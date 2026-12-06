import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OptimIQ Consultus — Proven, Not Polished | Global Advisory & Executive Network',
  description:
    'OptimIQ Consultus connects GCC and global organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.',
  path: '/',
  keywords: ['executive advisory network', 'pre-vetted consultants', 'GCC transformation'],
});

export default function HomePage() {
  return <HomeClient />;
}
