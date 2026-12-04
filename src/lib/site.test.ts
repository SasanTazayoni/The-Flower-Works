import { describe, test, expect } from 'vitest';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  INSTAGRAM_URL,
  OPENING_HOURS,
  OPENING_HOURS_SUMMARY,
  SITE_URL,
  THEME_COLOR,
  formatTime,
  formatTimeShort,
} from './site';

describe('formatTime', () => {
  test.each([
    ['09:00', '9:00AM'],
    ['15:30', '3:30PM'],
    ['12:00', '12:00PM'],
    ['00:00', '12:00AM'],
    ['13:05', '1:05PM'],
    ['9', '9:00AM'],
  ])('%s -> %s', (input, expected) => {
    expect(formatTime(input)).toBe(expected);
  });
});

describe('formatTimeShort', () => {
  test.each([
    ['09:00', '9am'],
    ['15:30', '3:30pm'],
    ['13:00', '1pm'],
    ['12:00', '12pm'],
    ['00:00', '12am'],
    ['08:05', '8:05am'],
  ])('%s -> %s', (input, expected) => {
    expect(formatTimeShort(input)).toBe(expected);
  });
});

describe('opening hours', () => {
  test('use 24-hour HH:MM times, as schema.org requires, and close after they open', () => {
    for (const { opens, closes } of OPENING_HOURS) {
      expect(opens).toMatch(/^\d{2}:\d{2}$/);
      expect(closes).toMatch(/^\d{2}:\d{2}$/);
      expect(closes > opens).toBe(true);
    }
  });

  test('list each day at most once', () => {
    const days = OPENING_HOURS.flatMap((hours) => hours.days);
    expect(new Set(days).size).toBe(days.length);
  });

  test('summarise to the short form used in the contact page description', () => {
    expect(OPENING_HOURS_SUMMARY).toBe('Mon–Fri 9am–3:30pm, Sat 9am–1pm');
  });
});

describe('business details', () => {
  test('site URL is the https bare domain with no trailing slash', () => {
    expect(SITE_URL).toMatch(/^https:\/\/(?!www\.)[a-z.-]+[a-z]$/);
  });

  test('contact details are well formed', () => {
    expect(CONTACT_EMAIL).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    expect(CONTACT_PHONE_DISPLAY.replace(/\s/g, '')).toMatch(/^0\d{10}$/);
    expect(INSTAGRAM_URL).toMatch(/^https:\/\/www\.instagram\.com\/[\w.]+\/$/);
  });

  test('theme colour is a hex colour', () => {
    expect(THEME_COLOR).toMatch(/^#[0-9a-f]{6}$/i);
  });
});
