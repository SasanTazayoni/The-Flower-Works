export const SITE_URL = 'https://theflowerworks.co.uk';
export const SITE_NAME = 'The Flower Works';
export const DEFAULT_OG_IMAGE = '/images/hero-image.webp';
export const THEME_COLOR = '#fce89f';

export const CONTACT_PHONE_DISPLAY = '0208 960 7114';
export const CONTACT_EMAIL = 'theflowerworks@live.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/flowerworksw10/';

type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type OpeningHours = {
  days: readonly [DayOfWeek, ...DayOfWeek[]];
  label: string;
  shortLabel: string;
  opens: string;
  closes: string;
};

export const OPENING_HOURS: readonly OpeningHours[] = [
  {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    label: 'Mondays - Fridays',
    shortLabel: 'Mon–Fri',
    opens: '09:00',
    closes: '15:30',
  },
  { days: ['Saturday'], label: 'Saturdays', shortLabel: 'Sat', opens: '09:00', closes: '13:00' },
];

function splitTime(time: string) {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return { hour12: hours % 12 === 0 ? 12 : hours % 12, minutes, pm: hours >= 12 };
}

export function formatTime(time: string): string {
  const { hour12, minutes, pm } = splitTime(time);
  return `${hour12}:${String(minutes).padStart(2, '0')}${pm ? 'PM' : 'AM'}`;
}

export function formatTimeShort(time: string): string {
  const { hour12, minutes, pm } = splitTime(time);
  const mins = minutes ? `:${String(minutes).padStart(2, '0')}` : '';
  return `${hour12}${mins}${pm ? 'pm' : 'am'}`;
}

export const OPENING_HOURS_SUMMARY = OPENING_HOURS.map(
  ({ shortLabel, opens, closes }) => `${shortLabel} ${formatTimeShort(opens)}–${formatTimeShort(closes)}`,
).join(', ');
