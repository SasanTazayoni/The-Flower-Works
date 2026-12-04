'use client';

import { FocusEvent, KeyboardEvent, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleLeft, faCircleRight, faPause, faPlay } from '@/lib/icons';

const testimonials = [
  {
    text: "Many thanks to Laura and Jackie for delivering the flower letter tributes for my late mother's funeral. The flowers were fresh, the colour contrast vivid and all perfectly arranged. Ordered at short notice as well. Highly recommended.",
    author: 'Alex',
  },
  {
    text: "Fantastic florist! The flowers were beautiful - always important! - and delivery was fast and flawless, but more than that, the staff is phenomenal. Helpful, patient, and knowledgeable. Offered lovely suggestions once she knew the occasion. Will be ordering again and highly recommend!",
    author: 'Jeannie',
  },
  {
    text: "I adore this florist! They have provided flowers for 3 funerals our family has sadly had over the last year and despite the difficulties of these events, the exquisite beauty and quality of the flowers they provided helped us smile even in tough times. Thank you xx",
    author: 'Louisa',
  },
  {
    text: "A big thank you for the fabulous flowers for mum's funeral yesterday. Everyone remarked how fresh and vibrant they looked and about the quantity of flowers each arrangement had. Wonderful service from lovely people who knew exactly what we needed. Thank you.",
    author: 'Eileen',
  },
];

const AUTO_ADVANCE_INTERVAL_MS = 16000;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/**
 * Tabbed carousel following the WAI-ARIA Authoring Practices carousel pattern: a pause/play
 * control, rotation that stops while the pointer or keyboard focus is inside, a slide picker
 * with arrow-key navigation, and only the visible slide exposed to assistive technology.
 */
export default function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  // null until the visitor presses pause/play; until then, reduced-motion visitors start paused.
  const [pausedByUser, setPausedByUser] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focusedWithin, setFocusedWithin] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const idPrefix = useId();

  const paused = pausedByUser ?? prefersReducedMotion;
  const rotating = !paused && !hovered && !focusedWithin;

  // Advance after a full interval on the current slide. Any slide change, manual or automatic,
  // re-runs this effect, which restarts the countdown.
  useEffect(() => {
    if (!rotating) return;
    const timer = setTimeout(
      () => setActiveIndex((current) => (current + 1) % testimonials.length),
      AUTO_ADVANCE_INTERVAL_MS,
    );
    return () => clearTimeout(timer);
  }, [rotating, activeIndex]);

  function goTo(index: number) {
    setActiveIndex((index + testimonials.length) % testimonials.length);
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const target = {
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: testimonials.length - 1,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    const index = (target + testimonials.length) % testimonials.length;
    goTo(index);
    tabRefs.current[index]?.focus();
  }

  // Only keyboard focus pauses rotation; a mouse click on an arrow also focuses it, and that
  // shouldn't stop the carousel until the visitor clicks elsewhere.
  function handleFocus(e: FocusEvent<HTMLDivElement>) {
    if (e.target.matches(':focus-visible')) setFocusedWithin(true);
  }

  function handleBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocusedWithin(false);
  }

  return (
    <div
      className="card testimonials__card"
      data-animate="flip-down"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <button
        type="button"
        className="testimonials__pause"
        aria-label={paused ? 'Play testimonials' : 'Pause testimonials'}
        onClick={() => setPausedByUser(!paused)}
      >
        <FontAwesomeIcon icon={paused ? faPlay : faPause} />
      </button>
      <button
        type="button"
        className="testimonials__button previous"
        aria-label="Previous testimonial"
        onClick={() => goTo(activeIndex - 1)}
      >
        <FontAwesomeIcon icon={faCircleLeft} />
      </button>
      <button
        type="button"
        className="testimonials__button next"
        aria-label="Next testimonial"
        onClick={() => goTo(activeIndex + 1)}
      >
        <FontAwesomeIcon icon={faCircleRight} />
      </button>
      <div aria-live={rotating ? 'off' : 'polite'}>
        {testimonials.map((testimonial, index) => {
          const active = index === activeIndex;
          return (
            <blockquote
              key={testimonial.author}
              id={`${idPrefix}-slide-${index}`}
              className="testimonials__content"
              role="tabpanel"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonials.length}`}
              aria-hidden={!active}
              inert={!active}
              {...(active ? { 'data-active': true } : {})}
            >
              <p>{testimonial.text}</p>
              <footer>
                <cite>{testimonial.author}</cite>
              </footer>
            </blockquote>
          );
        })}
      </div>
      <div className="testimonials__tabs" role="tablist" aria-label="Choose a testimonial">
        {testimonials.map((testimonial, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={testimonial.author}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              className="testimonials__tab"
              role="tab"
              aria-label={`Testimonial ${index + 1}: ${testimonial.author}`}
              aria-selected={active}
              aria-controls={`${idPrefix}-slide-${index}`}
              tabIndex={active ? 0 : -1}
              onClick={() => goTo(index)}
              onKeyDown={handleTabKeyDown}
              {...(active ? { 'data-active': true } : {})}
            />
          );
        })}
      </div>
    </div>
  );
}
