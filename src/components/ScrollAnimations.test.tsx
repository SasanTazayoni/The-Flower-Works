import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, render } from '@testing-library/react';
import ScrollAnimations from './ScrollAnimations';
import { ENABLED_ATTR, READY_ATTR, VISIBLE_CLASS } from '@/lib/scroll-animations';
import { nth } from '../../test-utils/nth';

let mockPathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => mockPathname }));

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;
const observers: { callback: Callback; options?: IntersectionObserverInit; observed: Element[]; disconnect: ReturnType<typeof vi.fn> }[] = [];

class FakeIntersectionObserver {
  observed: Element[] = [];
  disconnect = vi.fn();
  constructor(public callback: Callback, public options?: IntersectionObserverInit) {
    observers.push(this);
  }
  observe(el: Element) {
    this.observed.push(el);
  }
}

const root = document.documentElement;

function page(...animations: string[]) {
  return animations.map((name, i) => (
    <div key={i} data-animate={name} data-testid={`el-${i}`} />
  ));
}

function fire(target: Element, isIntersecting: boolean, top: number) {
  act(() =>
    observers.at(-1)!.callback([
      { target, isIntersecting, boundingClientRect: { top } as DOMRectReadOnly },
    ]),
  );
}

describe('ScrollAnimations', () => {
  beforeEach(() => {
    observers.length = 0;
    mockPathname = '/';
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    root.setAttribute(ENABLED_ATTR, '');
    root.removeAttribute(READY_ATTR);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    root.removeAttribute(ENABLED_ATTR);
  });

  test('tells the head script it has started, so its fallback does not reveal everything', () => {
    render(<ScrollAnimations />);
    expect(root.hasAttribute(READY_ATTR)).toBe(true);
  });

  test('watches every [data-animate] element, triggering 120px above the bottom of the screen', () => {
    const { getByTestId } = render(
      <>
        {page('fade-in', 'flip-down', 'zoom-in-up')}
        <ScrollAnimations />
      </>,
    );
    expect(observers).toHaveLength(1);
    expect(nth(observers, 0).observed).toEqual([getByTestId('el-0'), getByTestId('el-1'), getByTestId('el-2')]);
    expect(nth(observers, 0).options).toEqual({ rootMargin: '0px 0px -120px 0px' });
  });

  test('animates an element in when it scrolls into view', () => {
    const { getByTestId } = render(
      <>
        {page('fade-in')}
        <ScrollAnimations />
      </>,
    );
    const el = getByTestId('el-0');
    fire(el, true, 300);
    expect(el).toHaveClass(VISIBLE_CLASS);
  });

  test('replays when an element drops back below the screen', () => {
    const { getByTestId } = render(
      <>
        {page('fade-in')}
        <ScrollAnimations />
      </>,
    );
    const el = getByTestId('el-0');
    fire(el, true, 300);
    fire(el, false, 900);
    expect(el).not.toHaveClass(VISIBLE_CLASS);
  });

  test('does not animate out when an element leaves through the top', () => {
    const { getByTestId } = render(
      <>
        {page('fade-in')}
        <ScrollAnimations />
      </>,
    );
    const el = getByTestId('el-0');
    fire(el, true, 300);
    fire(el, false, -400);
    expect(el).toHaveClass(VISIBLE_CLASS);
  });

  test("starts again for the new page's elements after client-side navigation", () => {
    const { rerender } = render(<ScrollAnimations />);
    const first = nth(observers, 0);

    mockPathname = '/gallery';
    rerender(<ScrollAnimations />);
    expect(first.disconnect).toHaveBeenCalled();
    expect(observers).toHaveLength(2);
  });

  test('stops watching when removed', () => {
    const { unmount } = render(<ScrollAnimations />);
    unmount();
    expect(nth(observers, 0).disconnect).toHaveBeenCalled();
  });

  test('does nothing when animations are off (reduced motion or the fallback fired)', () => {
    root.removeAttribute(ENABLED_ATTR);
    render(
      <>
        {page('fade-in')}
        <ScrollAnimations />
      </>,
    );
    expect(observers).toHaveLength(0);
    expect(root.hasAttribute(READY_ATTR)).toBe(true);
  });
});
