'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAddressCard,
  faBars,
  faCircleInfo,
  faHouse,
  faImages,
  faInstagram,
  faTruck,
} from '@/lib/icons';

const links = [
  { href: '/', label: 'Home', icon: faHouse },
  { href: '/about', label: 'About', icon: faCircleInfo },
  { href: '/services', label: 'Services', icon: faTruck },
  { href: '/gallery', label: 'Gallery', icon: faImages },
  { href: '/contact', label: 'Contact', icon: faAddressCard },
];

const MOBILE_MENU_ID = 'mobile-menu';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);
  const togglerRef = useRef<HTMLButtonElement>(null);

  // Navbar stays mounted across pages, so close the menu whenever the route changes
  // (link taps, back/forward). Adjusting state during render avoids an extra effect pass.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        togglerRef.current?.focus();
      }
    }

    function handlePointerDown(e: PointerEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <nav data-navbar="" ref={navRef}>
      <picture className="nav__component">
        <source media="(max-width: 768px)" srcSet="/images/flowerworkslogosmall.png" />
        <img
          src="/images/flowerworkslogo.png"
          className="nav__logo"
          alt="The Flower Works company logo"
          width={140}
          height={140}
        />
      </picture>
      <ul className="nav__component nav__menu">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={pathname === href ? 'active' : ''}
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="nav__component">
        <a
          href="https://www.instagram.com/flowerworksw10/?hl=en-gb"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit our Instagram page (opens in a new tab)"
          className="instagram-link"
          data-instagram-tooltip="Check out our Instagram"
        >
          <FontAwesomeIcon icon={faInstagram} />
        </a>
        <button
          ref={togglerRef}
          type="button"
          className="collapsible__toggler"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>
      <ul
        id={MOBILE_MENU_ID}
        className={`collapsible__content${menuOpen ? ' collapsible--expanded' : ''}`}
        inert={!menuOpen || undefined}
      >
        {links.map(({ href, label, icon }) => (
          <li key={href} className="nav__item">
            <Link
              href={href}
              className={pathname === href ? 'active' : ''}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <FontAwesomeIcon icon={icon} /> {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
