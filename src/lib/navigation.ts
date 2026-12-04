import { faAddressCard, faCircleInfo, faHouse, faImages, faTruck } from './icons';

export const NAV_LINKS = [
  { href: '/', label: 'Home', icon: faHouse },
  { href: '/about', label: 'About', icon: faCircleInfo },
  { href: '/services', label: 'Services', icon: faTruck },
  { href: '/gallery', label: 'Gallery', icon: faImages },
  { href: '/contact', label: 'Contact', icon: faAddressCard },
] as const;
