import fr from './fr.json';
import en from './en.json';
import ar from './ar.json';
import type { Locale } from '@/config/site';

export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = {
  fr,
  en,
  ar,
};

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries.fr;
}

export function getDir(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getHtmlLang(locale: Locale): string {
  if (locale === 'ar') return 'ar';
  if (locale === 'en') return 'en';
  return 'fr';
}

export function getHrefLang(locale: Locale): string {
  if (locale === 'ar') return 'ar-TN';
  if (locale === 'en') return 'en';
  return 'fr-TN';
}

export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  // Strip any existing locale prefix
  const stripped = clean.replace(/^\/(en|ar)(\/|$)/, '/');
  if (locale === 'fr') {
    return stripped === '' ? '/' : stripped;
  }
  return stripped === '/' ? `/${locale}/` : `/${locale}${stripped}`;
}

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en';
  if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  return 'fr';
}

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export function tField(field: LocalizedText, locale: Locale): string {
  return field[locale] || field.fr;
}
