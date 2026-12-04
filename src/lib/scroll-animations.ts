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
