import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { render } from '@testing-library/react';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import Home from './page';
import About from './about/page';
import Services from './services/page';
import Gallery from './gallery/page';
import Contact from './contact/page';
import PrivacyPolicy from './privacy-policy/page';
import Terms from './terms/page';
import { mockMatchMedia } from '../../test-utils/media';
import { nth } from '../../test-utils/nth';

const pages: Record<string, ComponentType> = {
  '/': Home,
  '/about': About,
  '/services': Services,
  '/gallery': Gallery,
  '/contact': Contact,
  '/privacy-policy': PrivacyPolicy,
  '/terms': Terms,
};

const publicFile = (url: string) => path.resolve('public', url.replace(/^\//, ''));

describe.each(Object.entries(pages))('page %s', (_, Page) => {
  beforeEach(() => {
    mockMatchMedia();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('puts its content in the main landmark the skip link targets', () => {
    const { container } = render(<Page />);
    const main = container.querySelector('main');
    expect(main).not.toBeNull();
    expect(main?.id).toBe('main-content');
    expect(container.querySelectorAll('main')).toHaveLength(1);
  });

  test('has exactly one h1, inside main', () => {
    const { container } = render(<Page />);
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(nth(h1s, 0).closest('main')).not.toBeNull();
  });

  test('never skips a heading level', () => {
    const { container } = render(<Page />);
    const levels = [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) =>
      Number(h.tagName[1]),
    );
    levels.slice(1).forEach((level, i) => {
      expect(level - nth(levels, i)).toBeLessThanOrEqual(1);
    });
  });

  test('gives every image alt text and a file that exists', () => {
    const { container } = render(<Page />);
    container.querySelectorAll('img').forEach((img) => {
      expect(img.getAttribute('alt')?.trim()).toBeTruthy();
      expect(existsSync(publicFile(img.getAttribute('src') ?? ''))).toBe(true);
    });
  });

  test('opens every external link in a new tab safely, and says so', () => {
    const { container } = render(<Page />);
    container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]').forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link.textContent).toContain('(opens in a new tab)');
    });
  });
});

describe('static files referenced in the code', () => {
  function sourceFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return sourceFiles(full);
      return /\.(tsx?|css)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
    });
  }

  test('every /images/ path exists in public/', () => {
    const referenced = sourceFiles(path.resolve('src')).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/\/images\/[\w.-]+\.(?:webp|jpg|jpeg|png|svg)/g)].map(
        (m) => m[0],
      ),
    );
    expect(referenced.length).toBeGreaterThan(0);
    for (const url of new Set(referenced)) expect(existsSync(publicFile(url)), url).toBe(true);
  });

  test('every gallery photo exists', () => {
    for (let n = 1; n <= 24; n++) {
      expect(existsSync(publicFile(`/images/gallerypic${n}.webp`))).toBe(true);
    }
  });
});
