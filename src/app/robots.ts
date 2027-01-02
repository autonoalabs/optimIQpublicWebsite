import type { MetadataRoute } from 'next';
import { SITE_URL, isProductionIndexingEnabled } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  if (!isProductionIndexingEnabled()) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/b94e2c71a5d3',
          '/b94e2c71a5d3/',
          '/thank-you',
          '/thank-you-client',
          '/thank-you-consultant',
          '/thank-you-firm',
          '/thank-you-message',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
