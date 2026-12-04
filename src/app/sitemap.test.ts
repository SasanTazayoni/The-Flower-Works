import { describe, test, expect } from 'vitest';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import sitemap from './sitemap';
import robots from './robots';
import { SITE_URL } from '@/lib/site';

function pageRoutes(dir: string, base = ''): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return pageRoutes(path.join(dir, entry.name), `${base}/${entry.name}`);
    return entry.name === 'page.tsx' ? [base || '/'] : [];
  });
}

describe('sitemap', () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  test('lists every page exactly once', () => {
    const expected = pageRoutes(path.resolve('src/app')).map((route) =>
      route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`,
    );
    expect([...urls].sort()).toEqual(expected.sort());
  });

  test('uses absolute URLs on the canonical domain', () => {
    urls.forEach((url) => expect(url.startsWith(`${SITE_URL}/`)).toBe(true));
  });

  test('gives the home page the top priority and every page a valid one', () => {
    expect(entries.find((e) => e.url === `${SITE_URL}/`)?.priority).toBe(1);
    entries.forEach((e) => {
      expect(e.priority).toBeGreaterThan(0);
      expect(e.priority).toBeLessThanOrEqual(1);
    });
  });
});

describe('robots.txt', () => {
  test('allows every crawler and points to the sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: `${SITE_URL}/sitemap.xml`,
    });
  });
});
