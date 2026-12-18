import descriptions from './photo-copy.json';
import type { NearbyLocale, Place } from './types';

const copy: Record<string, Record<NearbyLocale, { caption: string; alt: string }>> = descriptions;

// Commons names a different photographer in the description than in its Author field.
const attribution = {
  fr: 'Photographe cité dans la description : Vincent Maho-Duhamel. Champ « Auteur » sur Commons',
  en: 'Photographer named in the description: Vincent Maho-Duhamel. Commons author field',
  zh: '文件说明所列摄影者为 Vincent Maho-Duhamel。Commons 作者栏',
  de: 'Fotograf laut Beschreibung: Vincent Maho-Duhamel. Urheberfeld auf Commons',
  it: 'Fotografo indicato nella descrizione: Vincent Maho-Duhamel. Campo autore su Commons',
  es: 'Fotógrafo citado en la descripción: Vincent Maho-Duhamel. Campo de autor en Commons',
};

export function photoText(place: Place, locale: NearbyLocale) {
  const { caption, alt } = copy[place.slug][locale];
  const name = place.displayNames?.[locale] ?? place.name;
  return {
    caption,
    alt: name + (locale === 'zh' ? '，' : ' — ') + alt,
    note: place.slug === 'jardin-confluence' ? attribution[locale] : undefined,
  };
}
