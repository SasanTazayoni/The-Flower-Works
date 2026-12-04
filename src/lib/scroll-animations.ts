// Scroll-in animations (replaces the AOS library). Elements opt in with data-animate="fade-in" |
// "flip-down" | "zoom-in-up"; the matching CSS is in styles.css under "Scroll animations".
//
// Content must never get stuck invisible, so the hidden starting state only applies while <html>
// has ENABLED_ATTR. The inline head script below adds it before first paint, but only when
// JavaScript runs and the visitor hasn't asked for reduced motion. If the page's scripts haven't
// started the animations within FALLBACK_MS (e.g. a failed bundle load), it removes the attribute
// again so everything shows.

export const ENABLED_ATTR = 'data-scroll-animations';
export const READY_ATTR = 'data-scroll-animations-ready';
export const VISIBLE_CLASS = 'is-visible';
const FALLBACK_MS = 4000;

export const enableScrollAnimationsScript = `(function () {
  var root = document.documentElement;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.setAttribute('${ENABLED_ATTR}', '');
  setTimeout(function () {
    if (!root.hasAttribute('${READY_ATTR}')) root.removeAttribute('${ENABLED_ATTR}');
  }, ${FALLBACK_MS});
})();`;
