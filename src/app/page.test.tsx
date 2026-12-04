import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { preload } from 'react-dom';
import Home from './page';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  INSTAGRAM_URL,
  OPENING_HOURS,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';
import { declaration, mediaMatches, parseCss, siteCss } from '../../test-utils/css';
import { mockMatchMedia } from '../../test-utils/media';
import { nth } from '../../test-utils/nth';

vi.mock('react-dom', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-dom')>()),
  preload: vi.fn(),
}));

function heroImageForWidth(width: number): string {
  const rules = parseCss(siteCss()).filter(
    (r) => r.selector === '.hero__container' && declaration(r, 'background-image'),
  );
  const applied = rules.filter((r) => mediaMatches(r.media, width)).at(-1);
  const url = applied && declaration(applied, 'background-image')?.match(/url\(([^)]+)\)/)?.[1];
  if (!url) throw new Error(`no hero background image at ${width}px`);
  return url;
}

describe('Home page', () => {
  beforeEach(() => {
    mockMatchMedia();
    vi.mocked(preload).mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('opens with the hero heading at the top of main', () => {
    render(<Home />);
    const h1 = screen.getByRole('heading', { level: 1, name: SITE_NAME });
    const main = screen.getByRole('main');
    expect(main.querySelector('h1')).toBe(h1);
    expect(main.firstElementChild?.contains(h1)).toBe(true);
  });

  test.each([320, 428, 429, 800, 1024, 1025, 1920])(
    'at %ipx wide, preloads exactly the hero image the CSS shows, at high priority',
    (width) => {
      render(<Home />);
      const calls = vi.mocked(preload).mock.calls;
      const matching = calls.filter(([, options]) => mediaMatches(options?.media ?? null, width));
      expect(matching).toHaveLength(1);
      const [href, options] = nth(matching, 0);
      expect(href).toBe(heroImageForWidth(width));
      expect(options).toMatchObject({ as: 'image', fetchPriority: 'high' });
    },
  );

  test('describes the business to search engines with structured data from the shared details', () => {
    const { container } = render(<Home />);
    const data = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}',
    );
    expect(data).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Florist',
      name: SITE_NAME,
      url: SITE_URL,
      telephone: CONTACT_PHONE_DISPLAY,
      email: CONTACT_EMAIL,
      sameAs: [INSTAGRAM_URL],
      address: { '@type': 'PostalAddress', addressCountry: 'GB' },
    });
    expect(data.openingHoursSpecification).toEqual(
      OPENING_HOURS.map(({ days, opens, closes }) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days.length === 1 ? days[0] : days,
        opens,
        closes,
      })),
    );
  });

  test('introduces the business and its services, each with links onward', () => {
    render(<Home />);
    for (const [heading, links] of [
      ['A little about us', ['About', 'Contact']],
      ['Our flowers and services', ['Gallery', 'Services']],
    ] as const) {
      const section = screen.getByRole('heading', { level: 2, name: heading }).closest('section')!;
      expect(within(section).getAllByRole('link').map((l) => l.textContent)).toEqual(links);
    }
  });

  test('links its buttons to the right pages', () => {
    render(<Home />);
    for (const [name, href] of [
      ['About', '/about'],
      ['Contact', '/contact'],
      ['Gallery', '/gallery'],
      ['Services', '/services'],
    ]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    }
  });

  test('ends with the testimonials carousel', () => {
    render(<Home />);
    const section = screen.getByRole('heading', { level: 2, name: 'Testimonials' }).closest('section')!;
    expect(within(section).getByRole('region', { name: 'Testimonials' })).toBeInTheDocument();
  });
});
