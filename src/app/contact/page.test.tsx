import { describe, test, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact, { metadata } from './page';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  OPENING_HOURS,
  OPENING_HOURS_SUMMARY,
  formatTime,
} from '@/lib/site';

const form = () => document.querySelector('form') as HTMLFormElement;
const name = () => screen.getByLabelText('Full name') as HTMLInputElement;
const email = () => screen.getByLabelText('Email') as HTMLInputElement;
const enquiry = () => screen.getByLabelText('Your enquiry') as HTMLTextAreaElement;

function fillValidForm() {
  fireEvent.change(name(), { target: { value: 'Jane Smith' } });
  fireEvent.change(email(), { target: { value: 'jane@example.com' } });
  fireEvent.change(enquiry(), { target: { value: 'I would like a funeral wreath, please.' } });
}

describe('Contact page', () => {
  describe('contact details', () => {
    test('is headed "Contact us"', () => {
      render(<Contact />);
      expect(screen.getByRole('heading', { level: 1, name: 'Contact us' })).toBeInTheDocument();
    });

    test('shows the phone number and email', () => {
      render(<Contact />);
      expect(screen.getByText(CONTACT_PHONE_DISPLAY, { exact: false })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toBeInTheDocument();
    });

    test('shows the opening hours from the shared details', () => {
      render(<Contact />);
      for (const { label, opens, closes } of OPENING_HOURS) {
        expect(
          screen.getByText(`${label} at ${formatTime(opens)} - ${formatTime(closes)}`),
        ).toBeInTheDocument();
      }
      expect(screen.getByText('Mondays - Fridays at 9:00AM - 3:30PM')).toBeInTheDocument();
    });

    test('mentions the same opening hours in its search description', () => {
      expect(metadata.description).toContain(`Open ${OPENING_HOURS_SUMMARY}.`);
    });

    test("shows the owner's photo at its real size", () => {
      render(<Contact />);
      const photo = screen.getByAltText(/^The owner of The Flower Works/);
      expect(photo).toHaveAttribute('width', '713');
      expect(photo).toHaveAttribute('height', '887');
    });
  });

  describe('enquiries form', () => {
    test('posts to Formspree', () => {
      render(<Contact />);
      expect(form().getAttribute('action')).toMatch(/^https:\/\/formspree\.io\/f\/\w+$/);
      expect(form()).toHaveAttribute('method', 'POST');
    });

    test('has a labelled, required field for name, email and enquiry', () => {
      render(<Contact />);
      expect(name()).toHaveAttribute('name', 'fullname');
      expect(email()).toHaveAttribute('type', 'email');
      expect(enquiry()).toHaveAttribute('name', 'enquiry');
      [name(), email(), enquiry()].forEach((field) => expect(field).toBeRequired());
    });

    test('allows realistic lengths: name up to 100, email 5–254, enquiry 10–300 characters', () => {
      render(<Contact />);
      expect(name()).toHaveAttribute('maxLength', '100');
      expect(email()).toHaveAttribute('minLength', '5');
      expect(email()).toHaveAttribute('maxLength', '254');
      expect(enquiry()).toHaveAttribute('minLength', '10');
      expect(enquiry()).toHaveAttribute('maxLength', '300');
    });

    test('accepts a long email address in full', async () => {
      const user = userEvent.setup();
      render(<Contact />);
      const longEmail = 'firstname.middlename.lastname@example-flower-company.co.uk';
      await user.type(email(), longEmail);
      expect(email().value).toBe(longEmail);
      expect(email().checkValidity()).toBe(true);
    });

    test('describes each field with a visible hint', () => {
      render(<Contact />);
      expect(name()).toHaveAccessibleDescription('Required. Maximum 100 characters.');
      expect(email()).toHaveAccessibleDescription('Required. Enter a valid email address.');
      expect(enquiry()).toHaveAccessibleDescription('Required. Between 10 and 300 characters.');
    });

    test('is invalid until required fields are filled correctly', () => {
      render(<Contact />);
      expect(form().checkValidity()).toBe(false);
      fillValidForm();
      expect(form().checkValidity()).toBe(true);
      fireEvent.change(email(), { target: { value: 'not-an-email' } });
      expect(email().validity.typeMismatch).toBe(true);
    });

    test('has a spam honeypot hidden from people, screen readers and the keyboard', () => {
      render(<Contact />);
      const honeypot = document.querySelector<HTMLInputElement>('input[name="_gotcha"]')!;
      expect(honeypot).toHaveValue('');
      expect(honeypot).toHaveAttribute('tabIndex', '-1');
      expect(honeypot).toHaveAttribute('autoComplete', 'off');
      expect(honeypot.closest('[aria-hidden="true"]')).toHaveClass('form__honeypot');
      expect(screen.queryByRole('textbox', { name: /leave this field empty/i })).toBeNull();
    });

    test('submits with Submit and empties every field with Clear', () => {
      render(<Contact />);
      expect(screen.getByRole('button', { name: 'Submit' })).toHaveAttribute('type', 'submit');
      fillValidForm();
      fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
      [name(), email(), enquiry()].forEach((field) => expect(field.value).toBe(''));
    });
  });

  describe('map', () => {
    test('embeds the shop location from Google Maps, lazily, with a descriptive title', () => {
      render(<Contact />);
      const map = screen.getByTitle('Map showing The Flower Works location in West London');
      expect(map.getAttribute('src')).toMatch(/^https:\/\/www\.google\.com\/maps\/embed\?/);
      expect(map).toHaveAttribute('loading', 'lazy');
      expect(map).toHaveAttribute('allowFullScreen');
    });

    test('sends Google only the site domain, not the full page URL', () => {
      render(<Contact />);
      expect(screen.getByTitle(/^Map showing/)).not.toHaveAttribute('referrerPolicy');
    });
  });
});
