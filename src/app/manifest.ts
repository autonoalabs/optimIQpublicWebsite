import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OptimIQ Consultus — Proven, Not Polished',
    short_name: 'OptimIQ',
    description:
      'OptimIQ Consultus connects GCC and global organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0C2E2A',
    theme_color: '#0C2E2A',
    icons: [
      {
        src: '/icon',
        sizes: '64x64',
        type: 'image/png',
      },
    ],
  };
}
