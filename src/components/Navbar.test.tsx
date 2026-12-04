import { describe, test, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';
import { NAV_LINKS } from '@/lib/navigation';
import { INSTAGRAM_URL } from '@/lib/site';

let mockPathname = '/';

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));

beforeEach(() => {
  mockPathname = '/';
});

const toggle = () => screen.getByRole('button', { name: 'Menu' });
function mobileList(): HTMLElement {
  const list = document.getElementById(toggle().getAttribute('aria-controls') ?? '');
  if (!list) throw new Error('mobile menu not found');
  return list;
}
function desktopList(): HTMLElement {
  const list = document.querySelector<HTMLElement>('.nav__menu');
  if (!list) throw new Error('desktop menu not found');
  return list;
}
const isOpen = () => mobileList().classList.contains('collapsible--expanded');

describe('Navbar', () => {
  test('is the navigation landmark the scroll-to-top button measures', () => {
    render(<Navbar />);
    expect(screen.getByRole('navigation')).toHaveAttribute('data-navbar');
  });

  test('shows the full logo, swapping to the small logo on phones', () => {
    const { container } = render(<Navbar />);
    expect(screen.getByAltText('The Flower Works company logo')).toHaveAttribute(
      'src',
      '/images/flowerworkslogo.png',
    );
    expect(container.querySelector('source')).toHaveAttribute('media', '(max-width: 768px)');
  });

  test('lists every page in both menus, in order', () => {
    render(<Navbar />);
    for (const list of [desktopList(), mobileList()]) {
      const links = within(list).getAllByRole('link', { hidden: true });
      expect(links.map((link) => link.textContent?.trim())).toEqual(NAV_LINKS.map((l) => l.label));
      expect(links.map((link) => link.getAttribute('href'))).toEqual(NAV_LINKS.map((l) => l.href));
    }
  });

  test('gives every mobile menu link a decorative icon', () => {
    render(<Navbar />);
    for (const link of within(mobileList()).getAllByRole('link', { hidden: true })) {
      expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    }
  });

  test('marks only the current page in both menus', () => {
    mockPathname = '/about';
    render(<Navbar />);
    for (const list of [desktopList(), mobileList()]) {
      const current = list.querySelectorAll('[aria-current="page"]');
      expect(current).toHaveLength(1);
      expect(current[0]).toHaveTextContent('About');
      expect(current[0]).toHaveClass('active');
    }
  });

  test('links to Instagram in a new tab with a descriptive name', () => {
    render(<Navbar />);
    const instagram = screen.getByRole('link', {
      name: 'Visit our Instagram page (opens in a new tab)',
    });
    expect(instagram).toHaveAttribute('href', INSTAGRAM_URL);
    expect(instagram).toHaveAttribute('target', '_blank');
    expect(instagram).toHaveAttribute('data-instagram-tooltip', 'Check out our Instagram');
  });

  test('menu button opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    expect(isOpen()).toBe(false);
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
    expect(toggle()).toHaveAttribute('aria-controls', 'mobile-menu');
    expect(mobileList()).toHaveAttribute('inert');

    await user.click(toggle());
    expect(isOpen()).toBe(true);
    expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    expect(mobileList()).not.toHaveAttribute('inert');

    await user.click(toggle());
    expect(isOpen()).toBe(false);
  });

  test('tapping a link in the mobile menu closes it', async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());
    await user.click(within(mobileList()).getByRole('link', { name: 'Home' }));
    expect(isOpen()).toBe(false);
  });

  test('closes when the page changes, e.g. with the browser back button', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Navbar />);
    await user.click(toggle());

    mockPathname = '/gallery';
    rerender(<Navbar />);
    expect(isOpen()).toBe(false);
  });

  test('Escape closes the menu and returns focus to the menu button', async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());
    within(mobileList()).getByRole('link', { name: 'About' }).focus();

    await user.keyboard('{Escape}');
    expect(isOpen()).toBe(false);
    expect(toggle()).toHaveFocus();
  });

  test('other keys leave the menu open', async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());
    await user.keyboard('a');
    expect(isOpen()).toBe(true);
  });

  test('tapping outside the navbar closes the menu; tapping inside does not', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Navbar />
        <p>Page content</p>
      </>,
    );
    await user.click(toggle());

    fireEvent.pointerDown(screen.getByAltText('The Flower Works company logo'));
    expect(isOpen()).toBe(true);

    fireEvent.pointerDown(screen.getByText('Page content'));
    expect(isOpen()).toBe(false);
  });

  test('stops listening for Escape and outside taps once closed', async () => {
    const user = userEvent.setup();
    const addSpy = vi.spyOn(document, 'addEventListener');
    const removeSpy = vi.spyOn(document, 'removeEventListener');
    render(<Navbar />);

    await user.click(toggle());
    await user.click(toggle());

    const added = addSpy.mock.calls.filter(([type]) => type === 'keydown' || type === 'pointerdown');
    const removed = removeSpy.mock.calls.filter(
      ([type]) => type === 'keydown' || type === 'pointerdown',
    );
    expect(removed.map(([type, fn]) => [type, fn])).toEqual(
      expect.arrayContaining(added.map(([type, fn]) => [type, fn])),
    );
  });
});
