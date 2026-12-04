import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import TestimonialsCarousel from './TestimonialsCarousel';
import { mockMatchMedia, REDUCED_MOTION } from '../../test-utils/media';
import { nth } from '../../test-utils/nth';

const INTERVAL = 16000;

const carousel = () => screen.getByRole('region', { name: 'Testimonials' });
const slides = () => [...carousel().querySelectorAll<HTMLElement>('[aria-roledescription="slide"]')];
const tabs = () => within(screen.getByRole('tablist')).getAllByRole('tab');
const active = () => slides().findIndex((s) => s.hasAttribute('data-active'));
const pauseButton = () => screen.getByRole('button', { name: /(pause|play) testimonials/i });
const liveRegion = () => nth(slides(), 0).parentElement!;
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

function stubFocusVisible(value: boolean) {
  const original = Element.prototype.matches;
  return vi
    .spyOn(Element.prototype, 'matches')
    .mockImplementation(function (this: Element, selector: string) {
      return selector === ':focus-visible' ? value : original.call(this, selector);
    });
}

describe('TestimonialsCarousel', () => {
  let media: ReturnType<typeof mockMatchMedia>;

  beforeEach(() => {
    vi.useFakeTimers();
    media = mockMatchMedia();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('structure', () => {
    test('is a labelled carousel of four testimonials with authors', () => {
      render(<TestimonialsCarousel />);
      expect(carousel()).toHaveAttribute('aria-roledescription', 'carousel');
      expect(slides()).toHaveLength(4);
      slides().forEach((slide, i) => {
        expect(slide).toHaveAttribute('role', 'tabpanel');
        expect(slide).toHaveAttribute('aria-label', `${i + 1} of 4`);
        expect(slide.querySelector('cite')?.textContent).toBeTruthy();
      });
    });

    test('exposes only the visible slide to assistive technology', () => {
      render(<TestimonialsCarousel />);
      slides().forEach((slide, i) => {
        expect(slide).toHaveAttribute('aria-hidden', String(i !== 0));
        if (i === 0) expect(slide).not.toHaveAttribute('inert');
        else expect(slide).toHaveAttribute('inert');
      });
    });

    test('has one tab per slide, each controlling its slide', () => {
      render(<TestimonialsCarousel />);
      tabs().forEach((tab, i) => {
        expect(tab).toHaveAttribute('aria-controls', nth(slides(), i).id);
        expect(tab).toHaveAccessibleName(
          `Testimonial ${i + 1}: ${nth(slides(), i).querySelector('cite')?.textContent}`,
        );
      });
    });

    test('puts the pause control first, then the arrows, for keyboard users', () => {
      render(<TestimonialsCarousel />);
      const buttons = [...carousel().querySelectorAll('button')].slice(0, 3);
      expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual([
        'Pause testimonials',
        'Previous testimonial',
        'Next testimonial',
      ]);
    });

    test('all icons are decorative', () => {
      render(<TestimonialsCarousel />);
      carousel()
        .querySelectorAll('svg')
        .forEach((svg) => expect(svg).toHaveAttribute('aria-hidden', 'true'));
    });

    test('renders on the server with rotation on (no reduced-motion preference yet)', () => {
      const html = renderToString(<TestimonialsCarousel />);
      expect(html).toContain('aria-label="Pause testimonials"');
      expect(html).toContain('aria-live="off"');
    });
  });

  describe('navigation', () => {
    test('next and previous move one slide and wrap around', () => {
      render(<TestimonialsCarousel />);
      const next = screen.getByRole('button', { name: 'Next testimonial' });
      const previous = screen.getByRole('button', { name: 'Previous testimonial' });

      fireEvent.click(next);
      expect(active()).toBe(1);
      fireEvent.click(previous);
      fireEvent.click(previous);
      expect(active()).toBe(3);
      fireEvent.click(next);
      expect(active()).toBe(0);
    });

    test('clicking a tab shows its slide and selects that tab', () => {
      render(<TestimonialsCarousel />);
      fireEvent.click(nth(tabs(), 2));
      expect(active()).toBe(2);
      expect(nth(tabs(), 2)).toHaveAttribute('aria-selected', 'true');
      expect(tabs().filter((t) => t.getAttribute('aria-selected') === 'true')).toHaveLength(1);
    });

    test('the tabs are a single Tab stop', () => {
      render(<TestimonialsCarousel />);
      expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1, -1, -1]);
    });

    test.each([
      ['{ArrowRight}', 0, 1],
      ['{ArrowLeft}', 0, 3],
      ['{ArrowRight}', 3, 0],
      ['{End}', 0, 3],
      ['{Home}', 2, 0],
    ])('%s from slide %i goes to slide %i and moves focus', (key, from, to) => {
      render(<TestimonialsCarousel />);
      fireEvent.click(nth(tabs(), from));
      nth(tabs(), from).focus();
      fireEvent.keyDown(nth(tabs(), from), { key: key.slice(1, -1) });
      expect(active()).toBe(to);
      expect(nth(tabs(), to)).toHaveFocus();
    });

    test('other keys on the tabs do nothing', () => {
      render(<TestimonialsCarousel />);
      fireEvent.keyDown(nth(tabs(), 0), { key: 'a' });
      expect(active()).toBe(0);
    });
  });

  describe('auto-rotation', () => {
    test('advances every 16 seconds and wraps around', () => {
      render(<TestimonialsCarousel />);
      advance(INTERVAL - 1);
      expect(active()).toBe(0);
      advance(1);
      expect(active()).toBe(1);
      advance(INTERVAL);
      advance(INTERVAL);
      expect(active()).toBe(3);
      advance(INTERVAL);
      expect(active()).toBe(0);
    });

    test('restarts the countdown after any manual change', () => {
      render(<TestimonialsCarousel />);
      advance(12000);
      fireEvent.click(screen.getByRole('button', { name: 'Next testimonial' }));
      advance(INTERVAL - 1);
      expect(active()).toBe(1);
      advance(1);
      expect(active()).toBe(2);
    });

    test('keeps the live region quiet while rotating, and polite while not', () => {
      render(<TestimonialsCarousel />);
      expect(liveRegion()).toHaveAttribute('aria-live', 'off');
      fireEvent.click(pauseButton());
      expect(liveRegion()).toHaveAttribute('aria-live', 'polite');
    });

    test('the pause button stops and restarts rotation', () => {
      render(<TestimonialsCarousel />);
      fireEvent.click(pauseButton());
      expect(pauseButton()).toHaveAccessibleName('Play testimonials');
      advance(INTERVAL * 2);
      expect(active()).toBe(0);

      fireEvent.click(pauseButton());
      expect(pauseButton()).toHaveAccessibleName('Pause testimonials');
      advance(INTERVAL);
      expect(active()).toBe(1);
    });

    test('pauses while the pointer is over it', () => {
      render(<TestimonialsCarousel />);
      fireEvent.mouseEnter(carousel());
      advance(INTERVAL * 2);
      expect(active()).toBe(0);
      fireEvent.mouseLeave(carousel());
      advance(INTERVAL);
      expect(active()).toBe(1);
    });

    test('pauses while keyboard focus is inside, and resumes when it leaves', () => {
      stubFocusVisible(true);
      render(
        <>
          <TestimonialsCarousel />
          <button>Outside</button>
        </>,
      );
      fireEvent.focus(pauseButton());
      expect(liveRegion()).toHaveAttribute('aria-live', 'polite');

      fireEvent.blur(pauseButton(), { relatedTarget: nth(tabs(), 0) });
      expect(liveRegion()).toHaveAttribute('aria-live', 'polite');

      fireEvent.blur(nth(tabs(), 0), { relatedTarget: screen.getByText('Outside') });
      expect(liveRegion()).toHaveAttribute('aria-live', 'off');
    });

    test('a mouse click that focuses an arrow does not pause it', () => {
      stubFocusVisible(false);
      render(<TestimonialsCarousel />);
      fireEvent.focus(screen.getByRole('button', { name: 'Next testimonial' }));
      expect(liveRegion()).toHaveAttribute('aria-live', 'off');
    });

    test('starts paused for visitors who prefer reduced motion', () => {
      media.set(REDUCED_MOTION, true);
      render(<TestimonialsCarousel />);
      expect(pauseButton()).toHaveAccessibleName('Play testimonials');
      advance(INTERVAL * 2);
      expect(active()).toBe(0);
    });

    test('follows the reduced-motion setting if it changes, until the visitor chooses', () => {
      render(<TestimonialsCarousel />);
      act(() => media.set(REDUCED_MOTION, true));
      expect(pauseButton()).toHaveAccessibleName('Play testimonials');

      fireEvent.click(pauseButton());
      act(() => media.set(REDUCED_MOTION, true));
      expect(pauseButton()).toHaveAccessibleName('Pause testimonials');
    });

    test('stops listening for the reduced-motion setting when removed', () => {
      const { unmount } = render(<TestimonialsCarousel />);
      expect(media.listenerCount()).toBeGreaterThan(0);
      unmount();
      expect(media.listenerCount()).toBe(0);
    });
  });
});
