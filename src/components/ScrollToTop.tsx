'use client';

import { MouseEvent, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { SKIP_LINK_ID } from '@/lib/ids';
import { faAnglesUp } from '@/lib/icons';

const NAVBAR_HEIGHTS_BEFORE_SHOWING = 2;
const FALLBACK_NAVBAR_HEIGHT = 140;

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const navbar = document.querySelector<HTMLElement>('[data-navbar]');
    let threshold = 0;
    let frame = 0;

    function measure() {
      const navHeight = navbar?.offsetHeight ?? FALLBACK_NAVBAR_HEIGHT;
      threshold = navHeight * NAVBAR_HEIGHTS_BEFORE_SHOWING;
    }

    function update() {
      frame = 0;
      setVisible(window.scrollY > threshold);
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function handleResize() {
      measure();
      handleScroll();
    }

    measure();
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Not 'auto': that defers to the CSS `scroll-behavior: smooth`.
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });

    if (e.detail === 0) {
      document.getElementById(SKIP_LINK_ID)?.focus({ preventScroll: true });
    } else {
      e.currentTarget.blur();
    }
  }

  return (
    <button
      type="button"
      className={`scroll-up-link${visible ? ' show-link' : ''}`}
      aria-label="Scroll to top"
      onClick={handleClick}
    >
      <FontAwesomeIcon icon={faAnglesUp} />
    </button>
  );
}
