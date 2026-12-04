import { vi } from 'vitest';

type Listener = () => void;

export function mockMatchMedia(initial: Record<string, boolean> = {}) {
  const matches = { ...initial };
  const listeners = new Set<Listener>();

  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      get matches() {
        return matches[query] ?? false;
      },
      media: query,
      addEventListener: (_: string, listener: Listener) => listeners.add(listener),
      removeEventListener: (_: string, listener: Listener) => listeners.delete(listener),
    })),
  );

  return {
    set(query: string, value: boolean) {
      matches[query] = value;
      listeners.forEach((listener) => listener());
    },
    listenerCount: () => listeners.size,
  };
}

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
