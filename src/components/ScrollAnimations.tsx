'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ENABLED_ATTR, READY_ATTR, VISIBLE_CLASS } from '@/lib/scroll-animations';

const TRIGGER_OFFSET_PX = 120;

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute(READY_ATTR, '');
    if (!root.hasAttribute(ENABLED_ATTR)) return;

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
