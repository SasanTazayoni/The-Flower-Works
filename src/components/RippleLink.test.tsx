import { describe, test, expect, vi, afterEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import RippleLink from './RippleLink';

describe('RippleLink', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test('is a link styled as a button by default', () => {
    render(<RippleLink href="/about">About</RippleLink>);
    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveClass('button');
  });

  test('accepts a different class', () => {
    render(
      <RippleLink href="/gallery" className="cta">
        Gallery
      </RippleLink>,
    );
    expect(screen.getByRole('link', { name: 'Gallery' })).toHaveAttribute('class', 'cta');
  });

  test('starts a ripple where the pointer enters, then removes it after 500ms', () => {
    vi.useFakeTimers();
    render(<RippleLink href="/about">About</RippleLink>);
    const link = screen.getByRole('link', { name: 'About' });
    link.getBoundingClientRect = () => ({ left: 100, top: 50 }) as DOMRect;

    fireEvent.mouseEnter(link, { clientX: 130, clientY: 70 });
    const ripple = link.querySelector('span');
    expect(ripple).toHaveStyle({ left: '30px', top: '20px' });

    act(() => vi.advanceTimersByTime(499));
    expect(link.querySelector('span')).not.toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(link.querySelector('span')).toBeNull();
  });

  test('the ripple does not change the link text', () => {
    render(<RippleLink href="/about">About</RippleLink>);
    const link = screen.getByRole('link', { name: 'About' });
    fireEvent.mouseEnter(link, { clientX: 0, clientY: 0 });
    expect(link).toHaveAccessibleName('About');
  });
});
