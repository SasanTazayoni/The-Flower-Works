import { describe, test, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Footer from './Footer';
import { NAV_LINKS } from '@/lib/navigation';

describe('Footer', () => {
  test('repeats the main navigation, in the same order', () => {
    render(<Footer />);
    const links = within(screen.getByRole('list')).getAllByRole('link');
    expect(links.map((l) => [l.textContent, l.getAttribute('href')])).toEqual(
      NAV_LINKS.map((l) => [l.label, l.href]),
    );
  });

  test('links to the legal pages', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Terms & Conditions' })).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy-policy',
    );
  });

  test('shows the logo, lazy-loaded because it is below the fold', () => {
    render(<Footer />);
    const logo = screen.getByAltText('The Flower Works company logo');
    expect(logo).toHaveAttribute('loading', 'lazy');
    expect(logo).toHaveAttribute('width');
    expect(logo).toHaveAttribute('height');
  });

  test('shows the copyright notice', () => {
    render(<Footer />);
    expect(screen.getByText(/© The Flower Works \d{4}\. All rights reserved\./)).toBeInTheDocument();
  });

  test('is the page footer landmark and adds no headings', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.queryAllByRole('heading')).toHaveLength(0);
  });
});
