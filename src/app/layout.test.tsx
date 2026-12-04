import { describe, test, expect, vi, afterEach } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import RootLayout, { metadata, viewport } from './layout';
import { enableScrollAnimationsScript } from '@/lib/scroll-animations';
import { SITE_URL, THEME_COLOR } from '@/lib/site';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));

function renderLayout() {
  const markup = renderToStaticMarkup(
    <RootLayout>
      <main id="main-content">
        <h1>Page content</h1>
      </main>
    </RootLayout>,
  );
  return new DOMParser().parseFromString(markup, 'text/html');
}

function required<T>(value: T | null | undefined, what: string): T {
  if (value == null) throw new Error(`${what} not found`);
  return value;
}

describe('RootLayout', () => {
  test('declares British English', () => {
    expect(renderLayout().documentElement.getAttribute('lang')).toBe('en-GB');
  });

  test('applies both self-hosted font variables', () => {
    expect([...renderLayout().documentElement.classList]).toEqual(
      expect.arrayContaining(['font-variable-Roboto', 'font-variable-Playfair-Display']),
    );
  });

  test('runs the scroll-animation script in <head>, before the page paints', () => {
    const script = required(renderLayout().head.querySelector('script'), 'head script');
    expect(script.textContent).toBe(enableScrollAnimationsScript);
  });

  test('starts with a skip link to the main content', () => {
    const doc = renderLayout();
    const first = required(doc.body.firstElementChild, 'first element');
    expect(first.tagName).toBe('A');
    expect(first.textContent).toBe('Skip to main content');
    expect(first.getAttribute('href')).toBe('#main-content');
    expect(first.id).toBe('skip-link');
  });

  test('wraps each page in the header navbar, the page itself and the footer, in that order', () => {
    const doc = renderLayout();
    const nav = required(doc.querySelector('body > header > nav'), 'navbar in header');
    const main = required(doc.getElementById('main-content'), 'main');
    const footer = required(doc.querySelector('body > footer'), 'footer');
    expect(nav.compareDocumentPosition(main)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(main.compareDocumentPosition(footer)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  test('includes the scroll-to-top button on every page', () => {
    expect(renderLayout().querySelector('button.scroll-up-link')).not.toBeNull();
  });

  test("adds no headings of its own, so each page's h1 comes first", () => {
    const headings = renderLayout().querySelectorAll('h1, h2, h3, h4, h5, h6');
    expect([...headings].map((h) => h.outerHTML)).toEqual(['<h1>Page content</h1>']);
  });
});

describe('site-wide metadata', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  test('resolves relative URLs against the live domain', () => {
    expect(metadata.metadataBase?.toString()).toBe(new URL(SITE_URL).toString());
  });

  test('links the web manifest, favicons and Apple touch icon', () => {
    expect(metadata.manifest).toBe('/site.webmanifest');
    expect(metadata.icons).toMatchObject({
      icon: [{ url: '/favicon-32x32.png' }, { url: '/favicon-16x16.png' }],
      apple: { url: '/apple-touch-icon.png' },
    });
  });

  test('sets the browser theme colour', () => {
    expect(viewport.themeColor).toBe(THEME_COLOR);
  });

  test('can be indexed by search engines when built for the live host', () => {
    expect(metadata.robots).toBeUndefined();
  });

  test('keeps the Vercel preview out of search results', async () => {
    vi.stubEnv('VERCEL', '1');
    vi.resetModules();
    const { metadata: preview } = await import('./layout');
    expect(preview.robots).toEqual({ index: false, follow: false });
  });
});
