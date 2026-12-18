import { photoText } from './photo-text';
import { pageAlternates } from '@/lib/alternates';
import { chineseNames } from './names';
import { nearbyLocales, type NearbyLocale, type Place, type PlaceCopy } from './types';
import { nearbyUI } from './ui';
import { SITE } from '@/lib/site';
import { photos } from './photos';
import { places } from './places';
import { translations } from './translations';

export const categories = ['gardens', 'heritage', 'culture', 'squares'] as const;
export const nearbyPlaces: Place[] = places.map((place) => {
  const copy = Object.fromEntries(nearbyLocales.map((locale) => {
    const value = translations[locale][place.slug];
    if (!value || value.split('|').length !== 4) {
      throw new Error(`Missing nearby copy: ${locale}/${place.slug}`);
    }
    const [history, highlights, visit, photo] = value.split('|');
    return [locale, { history, highlights, visit, photo }];
  })) as Record<NearbyLocale, PlaceCopy>;
  return { ...place, copy, displayNames: { zh: chineseNames[place.slug] }, image: photos[place.slug] };
});

export function getPlace(slug: string) {
  return nearbyPlaces.find((place) => place.slug === slug);
}

export function getRelatedPlaces(place: Place) {
  return nearbyPlaces.filter((candidate) => place.related.includes(candidate.slug) || candidate.related.includes(place.slug));
}

export function nearbyPath(locale: NearbyLocale, slug?: string) {
  return `/${locale}/alentours${slug ? `/${slug}` : ''}`;
}

export function nearbyAlternates(slug?: string) {
  return pageAlternates('fr', slug ? `/alentours/${slug}` : '/alentours').languages;
}

export function nearbyMetadata(locale: NearbyLocale, place?: Place) {
  const copy = nearbyUI[locale];
  const title = place ? `${place.displayNames?.[locale] ?? place.name} · ${copy.summary}` : `${copy.heading} · Rennes`;
  const description = place ? place.copy[locale].history.split(/(?<=[。.!?])\s+/)[0] : copy.intro;
  const images = place?.image ? [{ url: place.image.url, alt: photoText(place, locale).alt }] : undefined;
  const canonical = `${SITE.baseUrl}${nearbyPath(locale, place?.slug)}`;
  return {
    title, description,
    alternates: { canonical, languages: nearbyAlternates(place?.slug) },
    openGraph: { title, description, url: canonical, type: 'website' as const,
      ...(images && { images }),
    },
    twitter: { card: place?.image ? 'summary_large_image' as const : 'summary' as const, title, description,
      ...(images && { images }),
    },
  };
}
