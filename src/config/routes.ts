import type { Locale } from './site';

export const ROUTES = {
  home: '/',
  about: '/about',
  collection: '/collection',
  category: (slug: string) => `/collection/${slug}`,
  product: (slug: string) => `/product/${slug}`,
  ourWork: '/our-work',
  project: (slug: string) => `/our-work/${slug}`,
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  professionals: '/professionals',
  faq: '/faq',
  contact: '/contact',
  mySelection: '/my-selection',
  legalNotice: '/legal-notice',
  privacy: '/privacy',
} as const;

export function localeRoute(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const stripped = clean.replace(/^\/(en|fr|ar)(\/|$)/, '/');
  if (locale === 'en') {
    return stripped === '' ? '/' : stripped;
  }
  return stripped === '/' ? `/${locale}/` : `/${locale}${stripped}`;
}
