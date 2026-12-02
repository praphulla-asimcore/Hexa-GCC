import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { publicRoutes } from '@/lib/seo';
import lastmod from '@/lib/lastmod.json';

// Dates come from git history (npm run lastmod), never invented. A route without one
// is listed without lastmod.
const dates: Record<string, string> = lastmod;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: route === '/' ? SITE_URL : `${SITE_URL}${route}`,
    ...(dates[route] ? { lastModified: dates[route] } : {}),
  }));
}
