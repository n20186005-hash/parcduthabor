import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import { mapSlug, topicSlugs, pageAlternates } from './lib/alternates';
import { nearbyLocales } from './lib/nearby/types';
import { places } from './lib/nearby/places';

const localize = createMiddleware({ ...routing, alternateLinks: false });
const translated = new Set([
  '', '/privacy-policy', '/terms-of-service', '/cookie-settings', '/alentours',
  ...places.map(({ slug }) => `/alentours/${slug}`),
]);

export default function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/analytics-frame') return NextResponse.next();
  const [, locale, ...rest] = request.nextUrl.pathname.split('/');
  // German, Spanish and Italian have standalone routes, outside next-intl.
  const response = ['de', 'es', 'it'].includes(locale) ? NextResponse.next() : localize(request);
  if (!response.ok || !nearbyLocales.some(lang => lang === locale)) return response;

  const suffix = rest.length ? '/' + rest.join('/') : '';
  const topic = suffix === '/' + mapSlug || topicSlugs.some(slug => suffix === '/' + slug);
  if (topic || translated.has(suffix)) {
    const { languages } = pageAlternates(locale, suffix);
    const links = Object.entries(languages).map(([lang, url]) =>
      `<${url}>; rel="alternate"; hreflang="${lang}"`
    );
    response.headers.set('Link', links.join(', '));
  }
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
