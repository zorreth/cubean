import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/privacy', '/terms', '/profile/'],
      disallow: ['/stats', '/settings', '/api/'],
    },
    sitemap: 'https://cubean.net/sitemap.xml',
  };
}
