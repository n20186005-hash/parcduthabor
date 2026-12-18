import descriptions from './photo-copy.json';
import type { NearbyLocale, Place } from './types';

const copy: Record<string, Record<NearbyLocale, { caption: string; alt: string }>> = descriptions;

export function photoText(place: Place, locale: NearbyLocale) {
  const { caption, alt } = copy[place.slug][locale];
  const name = place.displayNames?.[locale] ?? place.name;
  return {
    caption,
    alt: name + (locale === 'zh' ? '，' : ' — ') + alt,
  };
}
