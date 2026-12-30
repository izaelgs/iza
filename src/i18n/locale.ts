export type Locale = 'pt' | 'en';

export const DEFAULT_LOCALE: Locale = 'pt';

export const LOCALE_COOKIE = 'iza_locale';

/** BCP 47 for <html lang> and schema.org */
export const htmlLang: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
};

/** Open Graph locale tokens */
export const ogLocale: Record<Locale, string> = {
  pt: 'pt_BR',
  en: 'en_US',
};

export function localePath(locale: Locale): string {
  return locale === 'pt' ? '/' : '/en/';
}

export function alternatePaths(): { locale: Locale; path: string; hreflang: string }[] {
  return [
    { locale: 'pt', path: '/', hreflang: 'pt-BR' },
    { locale: 'en', path: '/en/', hreflang: 'en' },
  ];
}