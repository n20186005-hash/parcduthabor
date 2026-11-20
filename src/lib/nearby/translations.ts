import type { NearbyLocale } from './types';
import de from './copy/de';
import en from './copy/en';
import es from './copy/es';
import fr from './copy/fr';
import it from './copy/it';
import zh from './copy/zh';

function bySlug(copy: string) {
  return Object.fromEntries(copy.split('\n').map((row) => {
    const separator = row.indexOf('|');
    return [row.slice(0, separator), row.slice(separator + 1)];
  }));
}

export const translations: Record<NearbyLocale, Record<string, string>> = {
  de: bySlug(de),
  en: bySlug(en),
  es: bySlug(es),
  fr: bySlug(fr),
  it: bySlug(it),
  zh: bySlug(zh),
};
