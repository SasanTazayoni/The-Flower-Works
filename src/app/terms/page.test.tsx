import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Terms from './page';
import { CONTACT_EMAIL } from '@/lib/site';

describe('Terms & Conditions page', () => {
  test('is headed "Terms & Conditions"', () => {
    render(<Terms />);
    expect(screen.getByRole('heading', { level: 1, name: 'Terms & Conditions' })).toBeInTheDocument();
  });

  test('covers ordering, delivery, substitution, liability, law and changes', () => {
    render(<Terms />);
    for (const heading of [
      'About us',
      'Our services',
      'Orders and enquiries',
      'Delivery',
      'Product substitution',
      'Limitation of liability',
      'Governing law',
      'Changes to these terms',
      'Contact us',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument();
    }
  });

  test('is governed by the law of England and Wales', () => {
    render(<Terms />);
    expect(screen.getByText(/governed by the laws of England and Wales/)).toBeInTheDocument();
  });

  test('ends with the business contact details', () => {
    render(<Terms />);
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toBeInTheDocument();
  });
});
