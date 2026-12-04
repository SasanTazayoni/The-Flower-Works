import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { ENABLED_ATTR, READY_ATTR, enableScrollAnimationsScript } from './scroll-animations';
import { mockMatchMedia, REDUCED_MOTION } from '../../test-utils/media';

const root = document.documentElement;
const runHeadScript = () => new Function(enableScrollAnimationsScript)();

describe('enableScrollAnimationsScript (runs in <head> before first paint)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    root.removeAttribute(ENABLED_ATTR);
    root.removeAttribute(READY_ATTR);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  test('turns animations on so content can start hidden', () => {
    mockMatchMedia();
    runHeadScript();
    expect(root.hasAttribute(ENABLED_ATTR)).toBe(true);
  });

  test('leaves animations off for visitors who prefer reduced motion', () => {
    mockMatchMedia({ [REDUCED_MOTION]: true });
    runHeadScript();
    expect(root.hasAttribute(ENABLED_ATTR)).toBe(false);
  });

  test('works in browsers without matchMedia', () => {
    vi.stubGlobal('matchMedia', undefined);
    runHeadScript();
    expect(root.hasAttribute(ENABLED_ATTR)).toBe(true);
  });

  test('shows all content again if the page scripts never start the animations', () => {
    mockMatchMedia();
    runHeadScript();
    vi.advanceTimersByTime(3999);
    expect(root.hasAttribute(ENABLED_ATTR)).toBe(true);
    vi.advanceTimersByTime(1);
    expect(root.hasAttribute(ENABLED_ATTR)).toBe(false);
  });

  test('keeps animations on once the page scripts have started them', () => {
    mockMatchMedia();
    runHeadScript();
    root.setAttribute(READY_ATTR, '');
    vi.advanceTimersByTime(10000);
    expect(root.hasAttribute(ENABLED_ATTR)).toBe(true);
  });
});
