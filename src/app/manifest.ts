import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OptimIQ Consultus — Global Expertise | Connected Impact | Optimized Results',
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
        sizes: '128x128',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
