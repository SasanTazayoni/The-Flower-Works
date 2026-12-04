import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { THEME_COLOR, SITE_NAME } from '@/lib/site';

const publicFile = (url: string) => path.resolve('public', url.replace(/^\//, ''));
const manifest = JSON.parse(readFileSync(publicFile('/site.webmanifest'), 'utf8'));

describe('site.webmanifest', () => {
  test('names the site', () => {
    expect(manifest.name).toBe(SITE_NAME);
    expect(manifest.short_name.length).toBeGreaterThan(0);
    expect(manifest.short_name.length).toBeLessThanOrEqual(12);
  });

  test('provides 192px and 512px icons that exist', () => {
    const sizes = manifest.icons.map((icon: { sizes: string }) => icon.sizes);
    expect(sizes).toEqual(expect.arrayContaining(['192x192', '512x512']));
    for (const icon of manifest.icons) expect(existsSync(publicFile(icon.src))).toBe(true);
  });

  test('opens the home page as a standalone app in the brand colour', () => {
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.theme_color.toLowerCase()).toBe(THEME_COLOR.toLowerCase());
  });

  test('every favicon linked from the layout exists', () => {
    for (const icon of ['/favicon-16x16.png', '/favicon-32x32.png', '/apple-touch-icon.png']) {
      expect(existsSync(publicFile(icon))).toBe(true);
    }
  });
});
