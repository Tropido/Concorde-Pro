import en from './en.json';
import fr from './fr.json';
import ar from './ar.json';
import type { Locale } from '@/config/site';
import { localeRoute } from '@/config/routes';

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  fr,
  ar,
};

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries.en;
}

export function getDir(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getHtmlLang(locale: Locale): string {
  if (locale === 'ar') return 'ar';
  if (locale === 'fr') return 'fr';
  return 'en';
}

export function getHrefLang(locale: Locale): string {
  if (locale === 'ar') return 'ar';
  if (locale === 'fr') return 'fr';
  return 'en';
}

export function localizePath(path: string, locale: Locale): string {
  return localeRoute(path, locale);
}

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname === '/fr' || pathname.startsWith('/fr/')) return 'fr';
  if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  return 'en';
}

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
}

export function tField(field: LocalizedText, locale: Locale): string {
  return field[locale] || field.en;
}
