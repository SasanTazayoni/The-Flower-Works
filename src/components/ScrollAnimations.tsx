'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ENABLED_ATTR, READY_ATTR, VISIBLE_CLASS } from '@/lib/scroll-animations';

/** Elements animate in once their top is this far above the bottom of the viewport (AOS's default offset). */
const TRIGGER_OFFSET_PX = 120;

/**
 * Animates [data-animate] elements as they scroll into view, matching the old AOS settings:
 * replays when an element scrolls back below the viewport and in again, but doesn't animate
 * out when it leaves through the top. Re-runs on every route change for the new page's elements.
 */
export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute(READY_ATTR, '');
    if (!root.hasAttribute(ENABLED_ATTR)) return; // reduced motion, or the fallback already showed everything

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(VISIBLE_CLASS);
          } else if (entry.boundingClientRect.top > 0) {
            entry.target.classList.remove(VISIBLE_CLASS);
          }
        }
      },
      { rootMargin: `0px 0px -${TRIGGER_OFFSET_PX}px 0px` },
    );
    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
