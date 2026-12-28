import { nearbyLocales } from './nearby/types';
import { SITE } from './site';

export const mapSlug = 'thabor-travel-map';

export const topicSlugs = [
  'horaires', 'acces', 'roseraie', 'plan', 'que-faire-a-rennes', 'visiter-rennes-1-jour',
] as const;

// Use the canonical origin even when the request came through www.
export function pageAlternates(locale: string, suffix = '') {
  const url = (lang: string) => `${SITE.baseUrl}/${lang}${suffix}`;
  return {
    canonical: url(locale),
    languages: {
      ...Object.fromEntries(nearbyLocales.map(lang => [lang, url(lang)])),
      'x-default': url('fr'),
    },
  };
}
