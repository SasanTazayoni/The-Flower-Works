import { describe, test, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Services from './page';

describe('Services page', () => {
  test('is headed "Services and pricing"', () => {
    render(<Services />);
    expect(screen.getByRole('heading', { level: 1, name: 'Services and pricing' })).toBeInTheDocument();
  });

  test('lists prices for each product, plus a note that prices vary', () => {
    render(<Services />);
    const list = screen.getByRole('heading', { name: 'Discover our pricing options:' })
      .nextElementSibling as HTMLElement;
    const items = within(list).getAllByRole('listitem').map((li) => li.textContent);
    for (const product of ['Bouquets', 'Posies', 'Sheath in cellophane', 'Oasis arrangements', 'Wreaths']) {
      expect(items.some((item) => item?.startsWith(`${product}:`) && /£\d+ - £\d+/.test(item))).toBe(true);
    }
    expect(items.at(-1)).toMatch(/Prices may vary throughout the year/);
  });

  test('has a section for each service', () => {
    render(<Services />);
    for (const service of [
      'Floral Arrangements',
      'Delivery Services',
      'Custom Floral Designs',
      'Gift Items',
      'Funeral Services',
      'Plant Sales and Care',
      'Seasonal Decorations',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: service })).toBeInTheDocument();
    }
  });

  test('shows eight flower photos, sized and lazy-loaded', () => {
    render(<Services />);
    const photos = [
      'Tulips',
      'Roses',
      'Sunflowers',
      'Lilies',
      'Chrysanthemums',
      'Dahlias',
      'Hyacinths',
      'Orchids',
    ].map((name) => screen.getByAltText(name));
    for (const photo of photos) {
      expect(photo).toHaveAttribute('loading', 'lazy');
      expect(photo).toHaveAttribute('width', '200');
      expect(photo).toHaveAttribute('height', '200');
    }
  });

  test('links on to the Gallery and Contact pages', () => {
    render(<Services />);
    expect(screen.getByRole('link', { name: 'Gallery' })).toHaveAttribute('href', '/gallery');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
  });
});
