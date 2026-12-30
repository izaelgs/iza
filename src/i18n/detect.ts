import { DEFAULT_LOCALE, LOCALE_COOKIE, type Locale } from './locale';

/** ISO 3166-1 alpha-2 — primary English browsing regions */
const EN_COUNTRY_CODES = new Set([
  'US',
  'GB',
  'CA',
  'AU',
  'NZ',
  'IE',
  'SG',
  'IN',
  'PH',
  'ZA',
  'NG',
  'KE',
]);

/** Lusophone defaults (Brazil-focused site) */
const PT_COUNTRY_CODES = new Set(['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL']);

export function parseLocaleCookie(cookieHeader: string | null): Locale | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=(pt|en)(?:;|$)`));
  const value = match?.[1];
  return value === 'pt' || value === 'en' ? value : null;
}

function parseAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  const tags = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      let q = 1;
      for (const p of params) {
        const m = p.trim().match(/^q=(\d+(?:\.\d+)?)$/);
        if (m) q = Number(m[1]);
      }
      return { tag: tag.toLowerCase(), q };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of tags) {
    if (tag.startsWith('pt')) return 'pt';
    if (tag.startsWith('en')) return 'en';
  }
  return null;
}

export function pickLocale(options: {
  country?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  const country = options.country?.toUpperCase();

  if (country && PT_COUNTRY_CODES.has(country)) return 'pt';
  if (country && EN_COUNTRY_CODES.has(country)) return 'en';

  const fromHeader = parseAcceptLanguage(options.acceptLanguage);
  if (fromHeader) return fromHeader;

  return DEFAULT_LOCALE;
}