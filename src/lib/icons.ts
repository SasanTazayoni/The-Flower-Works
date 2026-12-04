// The only Font Awesome icons the site uses, bundled from npm instead of loaded from the Font Awesome CDN.
// Icon components import from here so the config below runs wherever an icon renders.
import { config } from '@fortawesome/fontawesome-svg-core';

// Font Awesome's CSS is imported once in the root layout; don't inject a <style> tag at runtime.
config.autoAddCss = false;

export { faInstagram } from '@fortawesome/free-brands-svg-icons';
export {
  faAddressCard,
  faCircleLeft,
  faCircleRight,
  faImages,
} from '@fortawesome/free-regular-svg-icons';
export {
  faAnglesUp,
  faBars,
  faCircleInfo,
  faHouse,
  faPause,
  faPlay,
  faTruck,
} from '@fortawesome/free-solid-svg-icons';
