import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PrivacyPolicy from './page';
import { CONTACT_EMAIL } from '@/lib/site';

describe('Privacy Policy page', () => {
  test('is headed "Privacy Policy"', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument();
  });

  test('covers the sections UK data protection law expects', () => {
    render(<PrivacyPolicy />);
    for (const heading of [
      'Contact details',
      'What information we collect, use, and why',
      'Lawful bases and data protection rights',
      'Where we get personal information from',
      'How long we keep information',
      'Who we share information with',
      'Cookies',
      'How to complain',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument();
    }
  });

  test('gives the business contact details', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toBeInTheDocument();
  });

  test('shows when it was last updated', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText(/^Last updated: \d{1,2} [A-Z][a-z]+ \d{4}$/)).toBeInTheDocument();
  });

  test('names Formspree as the processor of the enquiry form', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText(/receive and store customer enquiry/)).toHaveTextContent('Formspree');
  });

  test('explains that the web host processes visitors’ IP addresses, and names the host', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText(/our hosting provider automatically processes/)).toHaveTextContent(
      'IP address',
    );
    expect(screen.getByText(/host this website and process/)).toHaveTextContent('Hostinger');
  });

  test('says enquiries may leave the UK, and how that is safeguarded', () => {
    render(<PrivacyPolicy />);
    const transfer = screen.getByText(/transferred outside the UK/);
    expect(transfer).toHaveTextContent('Formspree is based in the United States');
    expect(transfer).toHaveTextContent(/UK–US data bridge|contractual clauses/);
  });

  test('names Google Maps as the only third party that may set cookies', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText(/map on our Contact page is embedded/)).toHaveTextContent('Google Maps');
    expect(screen.getByText(/served from this website itself/)).toBeInTheDocument();
  });

  test('explains how to complain to the ICO, with a link', () => {
    render(<PrivacyPolicy />);
    expect(screen.getByText(/Helpline number: 0303 123 1113/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^ico\.org\.uk\/make-a-complaint/ })).toHaveAttribute(
      'href',
      'https://www.ico.org.uk/make-a-complaint',
    );
  });
});
