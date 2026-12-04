import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ContactDetails from './ContactDetails';
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '@/lib/site';

describe('ContactDetails', () => {
  test('is marked up as contact information', () => {
    const { container } = render(<ContactDetails />);
    expect(container.firstElementChild?.tagName).toBe('ADDRESS');
  });

  test('shows the shop telephone number', () => {
    render(<ContactDetails />);
    expect(screen.getByText(CONTACT_PHONE_DISPLAY, { exact: false })).toHaveTextContent(
      `Telephone: ${CONTACT_PHONE_DISPLAY}`,
    );
  });

  test('links the email address so it opens a new message', () => {
    render(<ContactDetails />);
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}`,
    );
  });
});
