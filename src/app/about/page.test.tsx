import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from './page';
import { INSTAGRAM_URL } from '@/lib/site';

describe('About page', () => {
  test('is headed "About us"', () => {
    render(<About />);
    expect(screen.getByRole('heading', { level: 1, name: 'About us' })).toBeInTheDocument();
  });

  test('shows the shop front with its real size, so the layout does not jump', () => {
    render(<About />);
    const photo = screen.getByAltText(/^The Flower Works shop front/);
    expect(photo).toHaveAttribute('src', '/images/about-image.webp');
    expect(photo).toHaveAttribute('width', '749');
    expect(photo).toHaveAttribute('height', '749');
  });

  test('describes the family business, funeral work and delivery to funeral directors', () => {
    render(<About />);
    expect(screen.getByText(/small family-run business with over 30 years/)).toBeInTheDocument();
    expect(screen.getByText(/wreaths and sprays/)).toBeInTheDocument();
    expect(screen.getByText(/local Funeral Directors and the West London/)).toBeInTheDocument();
  });

  test('links to Instagram in a new tab', () => {
    render(<About />);
    const link = screen.getByRole('link', { name: /^Instagram/ });
    expect(link).toHaveAttribute('href', INSTAGRAM_URL);
    expect(link).toHaveAttribute('target', '_blank');
  });

  test('links on to Services and Contact', () => {
    render(<About />);
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
  });
});
