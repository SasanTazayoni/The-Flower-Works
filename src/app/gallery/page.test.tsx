import { describe, test, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Gallery from './page';
import { INSTAGRAM_URL } from '@/lib/site';

describe('Gallery page', () => {
  test('is headed "Our flowers"', () => {
    render(<Gallery />);
    expect(screen.getByRole('heading', { level: 1, name: 'Our flowers' })).toBeInTheDocument();
  });

  test('shows the 24 gallery photos in a list, in order, lazy-loaded', () => {
    render(<Gallery />);
    const photos = within(screen.getByRole('list')).getAllByRole('img');
    expect(photos.map((img) => img.getAttribute('src'))).toEqual(
      Array.from({ length: 24 }, (_, i) => `/images/gallerypic${i + 1}.webp`),
    );
    photos.forEach((img) => expect(img).toHaveAttribute('loading', 'lazy'));
  });

  test('gives every photo distinct alt text', () => {
    render(<Gallery />);
    const alts = screen.getAllByRole('img').map((img) => img.getAttribute('alt'));
    expect(new Set(alts).size).toBe(alts.length);
  });

  test('describes what each photo shows, rather than labelling it generically', () => {
    render(<Gallery />);
    for (const img of screen.getAllByRole('img')) {
      const alt = img.getAttribute('alt') ?? '';
      expect(alt.split(' ').length, alt).toBeGreaterThanOrEqual(5);
      expect(alt, alt).not.toMatch(/^(image|picture|photo) of|arrangement \d|\d+$/i);
      expect(alt, alt).toMatch(/roses|tulips|lilies|chrysanthemums|hydrangea|orchids|carnations|gerberas|sunflowers/i);
    }
  });

  test('points to Instagram for more photos', () => {
    render(<Gallery />);
    const link = screen.getByRole('link', { name: /^Instagram/ });
    expect(link).toHaveAttribute('href', INSTAGRAM_URL);
    expect(link.closest('p')).toHaveTextContent('Please see our Instagram (opens in a new tab) for more photos.');
  });
});
