import { describe, test, expect } from 'vitest';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';
import { metadata as home } from './page';
import { metadata as about } from './about/page';
import { metadata as services } from './services/page';
import { metadata as gallery } from './gallery/page';
import { metadata as contact } from './contact/page';
import { metadata as privacy } from './privacy-policy/page';
import { metadata as terms } from './terms/page';

const pages: Record<string, Metadata> = {
  '/': home,
  '/about': about,
  '/services': services,
  '/gallery': gallery,
  '/contact': contact,
  '/privacy-policy': privacy,
  '/terms': terms,
};

const titleOf = (metadata: Metadata) => String(metadata.title);

describe.each(Object.entries(pages))('metadata for %s', (path, metadata) => {
  test('title is 50–60 characters and names the business', () => {
    expect(titleOf(metadata).length).toBeGreaterThanOrEqual(50);
    expect(titleOf(metadata).length).toBeLessThanOrEqual(60);
    expect(titleOf(metadata)).toContain(SITE_NAME);
  });

  test('description is 120–160 characters', () => {
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
  });

  test('has a canonical URL for its own path', () => {
    expect(metadata.alternates?.canonical).toBe(path);
  });

  test('has complete Open Graph tags matching the page', () => {
    expect(metadata.openGraph).toMatchObject({
      type: 'website',
      siteName: SITE_NAME,
      url: path,
      title: titleOf(metadata),
      description: metadata.description,
      images: DEFAULT_OG_IMAGE,
    });
  });
});

describe('across the site', () => {
  test('every page has a unique title and description', () => {
    const all = Object.values(pages);
    expect(new Set(all.map(titleOf)).size).toBe(all.length);
    expect(new Set(all.map((m) => m.description)).size).toBe(all.length);
  });

  test('pageMetadata builds the title, description, canonical and Open Graph tags from one source', () => {
    expect(pageMetadata({ path: '/x', title: 'T', description: 'D' })).toEqual({
      title: 'T',
      description: 'D',
      alternates: { canonical: '/x' },
      openGraph: {
        type: 'website',
        siteName: SITE_NAME,
        url: '/x',
        title: 'T',
        description: 'D',
        images: DEFAULT_OG_IMAGE,
      },
    });
  });
});
