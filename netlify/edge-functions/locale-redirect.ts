import type { Context } from '@netlify/edge-functions';

import { LOCALE_COOKIE, parseLocaleCookie, pickLocale } from '../../src/i18n/detect.ts';

function setLocaleCookie(locale: 'pt' | 'en'): string {
  return `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
}

export default async function handler(request: Request, context: Context) {
  const url = new URL(request.url);

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return context.next();
  }

  if (url.pathname === '/en') {
    return Response.redirect(new URL('/en/', url), 301);
  }

  const cookieLocale = parseLocaleCookie(request.headers.get('cookie'));

  if (url.pathname === '/') {
    const target =
      cookieLocale ??
      pickLocale({
        country: context.geo?.country?.code,
        acceptLanguage: request.headers.get('accept-language'),
      });

    if (target === 'en') {
      const headers = new Headers({
        Location: new URL('/en/', url).href,
        'Set-Cookie': setLocaleCookie('en'),
      });
      return new Response(null, { status: 302, headers });
    }

    if (!cookieLocale) {
      const response = await context.next();
      const nextHeaders = new Headers(response.headers);
      nextHeaders.append('Set-Cookie', setLocaleCookie('pt'));
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: nextHeaders,
      });
    }
  }

  if (url.pathname === '/en/' && !cookieLocale) {
    const response = await context.next();
    const nextHeaders = new Headers(response.headers);
    nextHeaders.append('Set-Cookie', setLocaleCookie('en'));
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: nextHeaders,
    });
  }

  return context.next();
}