import { describe, test, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { declaration, parseCss, siteCss } from '../../test-utils/css';
import { ENABLED_ATTR, VISIBLE_CLASS } from '@/lib/scroll-animations';

const css = siteCss();
const rules = parseCss(css);
const reducedMotion = rules.filter((r) => r.media?.includes('prefers-reduced-motion: reduce'));

function animationsUsedInSource(): string[] {
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith('.tsx') ? [path.join(dir, e.name)] : [],
    );
  return [
    ...new Set(
      files(path.resolve('src')).flatMap((f) =>
        [...readFileSync(f, 'utf8').matchAll(/data-animate="([\w-]+)"/g)].flatMap((m) => m.slice(1)),
      ),
    ),
  ];
}

describe('styles.css', () => {
  test('never removes the focus outline', () => {
    const outlines = rules.filter((r) => declaration(r, 'outline') !== undefined);
    expect(outlines.length).toBeGreaterThan(0);
    for (const rule of outlines) {
      expect(declaration(rule, 'outline'), rule.selector).not.toMatch(/^(none|0)$/);
    }
  });

  test('uses the self-hosted font variables, never a font name on its own', () => {
    const families = rules.map((r) => declaration(r, 'font-family')).filter(Boolean);
    expect(families.length).toBeGreaterThan(0);
    families.forEach((family) => expect(family).toMatch(/^var\(--font-(roboto|playfair)\)/));
  });

  test('hides the scroll-to-top button from keyboards and screen readers until it is shown', () => {
    const hidden = rules.find((r) => r.selector === '.scroll-up-link' && !r.media)!;
    const shown = rules.find((r) => r.selector === '.show-link')!;
    expect(declaration(hidden, 'visibility')).toBe('hidden');
    expect(declaration(shown, 'visibility')).toBe('visible');
  });

  describe('scroll animations', () => {
    const animationRules = rules.filter((r) => r.selector.includes('[data-animate'));

    test('only hide content while the head script has turned animations on', () => {
      expect(animationRules.length).toBeGreaterThan(0);
      animationRules.forEach((r) => expect(r.selector.startsWith(`[${ENABLED_ATTR}]`)).toBe(true));
    });

    test.each(animationsUsedInSource())('"%s" has a hidden state and a visible state', (name) => {
      const selector = `[${ENABLED_ATTR}] [data-animate="${name}"]`;
      expect(rules.some((r) => r.selector === selector)).toBe(true);
      expect(rules.some((r) => r.selector === `${selector}.${VISIBLE_CLASS}`)).toBe(true);
    });
  });

  describe('reduced motion', () => {
    test('turns off smooth scrolling', () => {
      expect(reducedMotion.some((r) => r.selector === 'html' && declaration(r, 'scroll-behavior') === 'auto')).toBe(
        true,
      );
    });

    test.each(['.hero__container', '.hero__heading', '.scroll-up-link'])(
      'stops the %s animation',
      (selector) => {
        const animated = rules.some((r) => r.selector === selector && declaration(r, 'animation'));
        expect(animated).toBe(true);
        expect(
          reducedMotion.some(
            (r) => r.selector.split(',').map((s) => s.trim()).includes(selector) && declaration(r, 'animation') === 'none',
          ),
        ).toBe(true);
      },
    );

    test('hides the button ripple', () => {
      expect(reducedMotion.some((r) => r.selector === '.button > span' && declaration(r, 'display') === 'none')).toBe(
        true,
      );
    });
  });

  test('has no comments beyond the original section headings', () => {
    const comments = css.match(/\/\*[\s\S]*?\*\//g) ?? [];
    comments.forEach((c) => expect(c, c).toMatch(/^\/\* [\w &-]+ \*\/$/));
  });
});
