import { topicSlugs, pageAlternates } from '@/lib/alternates';
import { nearbyAlternates, nearbyPath, nearbyPlaces } from '@/lib/nearby';
import { nearbyLocales } from '@/lib/nearby/types';
import type { MetadataRoute } from 'next';

const base = 'https://parcduthabor.com';
const locales = ['fr', 'en', 'zh'];

const legalPages = ['privacy-policy', 'terms-of-service', 'cookie-settings'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Main locale homepages
  for (const locale of locales) {
    const url = `${base}/${locale}`;
    entries.push({
      url,
      changeFrequency: 'weekly',
      priority: locale === 'fr' ? 1.0 : 0.9,
    });
    // Legal / secondary pages per locale
    for (const page of legalPages) {
      entries.push({
        url: `${url}/${page}`,
        changeFrequency: 'monthly',
        priority: 0.2,
      });
    }
  }

  for (const locale of nearbyLocales) {
    for (const slug of topicSlugs) {
      const { canonical, languages } = pageAlternates(locale, `/${slug}`);
      entries.push({ url: canonical, alternates: { languages }, changeFrequency: 'monthly', priority: 0.7 });
    }
  }

  // Target-language SEO landing pages
  for (const [locale, priority] of [
    ['de', 0.8],
    ['it', 0.8],
    ['es', 0.8],
  ] as const) {
    entries.push({
      url: `${base}/${locale}`,
      changeFrequency: 'monthly',
      priority,
    });
    for (const page of legalPages) {
      entries.push({ url: `${base}/${locale}/${page}`, changeFrequency: 'monthly', priority: 0.2 });
    }
  }

  for (const locale of nearbyLocales) {
    for (const slug of [undefined, ...nearbyPlaces.map((place) => place.slug)]) {
      entries.push({
        url: `${base}${nearbyPath(locale, slug)}`,
        alternates: { languages: nearbyAlternates(slug) },
      });
    }
  }

  return entries;
}
