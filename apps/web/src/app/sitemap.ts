import type { MetadataRoute } from 'next';
import { getSiteUrl } from '../lib/api';

const TENANTS = ['demo', 'luxe', 'verde'];
const ROUTES = ['', '/properties', '/about', '/blog', '/faqs', '/contact', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  for (const tenant of TENANTS) {
    for (const route of ROUTES) {
      const path = `/tenant/${tenant}${route}`;
      const url = `${baseUrl}${path}`;
      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: route === '' || route === '/properties' ? 'daily' : 'weekly',
        priority: route === '' ? 0.9 : 0.7,
        alternates: {
          languages: {
            en: `${url}?lang=en`,
            fr: `${url}?lang=fr`,
            pt: `${url}?lang=pt`,
            ar: `${url}?lang=ar`,
          },
        },
      });
    }
  }

  return entries;
}
