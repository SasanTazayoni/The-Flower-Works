import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import ScrollToTop from './ScrollToTop';
import { SKIP_LINK_ID } from '@/lib/ids';
import { mockMatchMedia, REDUCED_MOTION } from '../../test-utils/media';

const button = () => screen.getByRole('button', { name: 'Scroll to top', hidden: true });
const isShown = () => button().classList.contains('show-link');

function scrollTo(y: number) {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
  fireEvent.scroll(window);
}

function renderWithNavbar(navbarHeight: number) {
  return render(
    <>
      <a href="#main-content" id={SKIP_LINK_ID}>
        Skip to main content
      </a>
      <nav
        data-navbar=""
        ref={(el) => {
          if (el) Object.defineProperty(el, 'offsetHeight', { value: navbarHeight, configurable: true });
        }}
      />
      <ScrollToTop />
    </>,
  );
}

const nextFrame = () => act(() => vi.advanceTimersToNextFrame());

describe('ScrollToTop', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    scrollTo(0);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  test('is hidden at the top of the page', async () => {
    renderWithNavbar(100);
    await nextFrame();
    expect(isShown()).toBe(false);
  });

  test('appears once the page has scrolled more than two navbar-heights', async () => {
    renderWithNavbar(100);
    scrollTo(200);
    await nextFrame();
    expect(isShown()).toBe(false);

    scrollTo(201);
    await nextFrame();
    expect(isShown()).toBe(true);

    scrollTo(0);
    await nextFrame();
    expect(isShown()).toBe(false);
  });

  test('shows straight away after a reload part-way down the page', async () => {
    Object.defineProperty(window, 'scrollY', { value: 900, configurable: true });
    renderWithNavbar(100);
    await nextFrame();
    expect(isShown()).toBe(true);
  });

  test('falls back to a 140px navbar if the navbar cannot be found', async () => {
    render(<ScrollToTop />);
    scrollTo(280);
    await nextFrame();
    expect(isShown()).toBe(false);
    scrollTo(281);
    await nextFrame();
    expect(isShown()).toBe(true);
  });

  test('checks visibility at most once per animation frame', async () => {
    const raf = vi.spyOn(window, 'requestAnimationFrame');
    renderWithNavbar(100);
    await nextFrame();
    raf.mockClear();

    scrollTo(300);
    scrollTo(400);
    scrollTo(500);
    expect(raf).toHaveBeenCalledTimes(1);
  });

  test('re-measures the navbar when the window is resized', async () => {
    let height = 100;
    const nav = document.createElement('nav');
    nav.setAttribute('data-navbar', '');
    Object.defineProperty(nav, 'offsetHeight', { get: () => height, configurable: true });
    document.body.append(nav);
    render(<ScrollToTop />);

    scrollTo(250);
    await nextFrame();
    expect(isShown()).toBe(true);

    height = 200;
    fireEvent(window, new Event('resize'));
    await nextFrame();
    expect(isShown()).toBe(false);
    nav.remove();
  });

  test('stops listening and cancels a pending check when removed', () => {
    const cancel = vi.spyOn(window, 'cancelAnimationFrame');
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = renderWithNavbar(100);
    scrollTo(500);

    unmount();
    expect(cancel).toHaveBeenCalled();
    expect(remove.mock.calls.map(([type]) => type)).toEqual(
      expect.arrayContaining(['scroll', 'resize']),
    );
  });

  test('scrolls smoothly to the top', () => {
    mockMatchMedia();
    renderWithNavbar(100);
    fireEvent.click(button(), { detail: 1 });
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  test('jumps instantly for visitors who prefer reduced motion', () => {
    mockMatchMedia({ [REDUCED_MOTION]: true });
    renderWithNavbar(100);
    fireEvent.click(button(), { detail: 1 });
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });

  test('keyboard activation moves focus to the skip link at the top of the page', () => {
    mockMatchMedia();
    renderWithNavbar(100);
    button().focus();
    fireEvent.click(button(), { detail: 0 });
    expect(screen.getByText('Skip to main content')).toHaveFocus();
  });

  test('a mouse click does not leave focus on the (now hidden) button', () => {
    mockMatchMedia();
    renderWithNavbar(100);
    button().focus();
    fireEvent.click(button(), { detail: 1 });
    expect(button()).not.toHaveFocus();
  });

  test('its icon is decorative', () => {
    renderWithNavbar(100);
    expect(button().querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
