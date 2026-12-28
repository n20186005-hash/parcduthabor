import { mapSlug } from '@/lib/alternates';
import type { NearbyLocale } from '@/lib/nearby/types';
import fr from './fr.json';
import en from './en.json';
import zh from './zh.json';
import de from './de.json';
import it from './it.json';
import es from './es.json';

export const mapCopy = { fr, en, zh, de, it, es };

export function mapPath(locale: NearbyLocale) {
  return '/' + locale + '/' + mapSlug;
}
