import type { MetadataRoute } from 'next';
import { getSiteUrl } from '../lib/api';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/tenant/*/admin'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
