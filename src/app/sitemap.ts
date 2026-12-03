import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const pages: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/about', priority: 0.8 },
  { path: '/services', priority: 0.8 },
  { path: '/gallery', priority: 0.8 },
  { path: '/contact', priority: 0.7 },
  { path: '/terms', priority: 0.3 },
  { path: '/privacy-policy', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === '/' ? '/' : path}`,
    priority,
  }));
}
