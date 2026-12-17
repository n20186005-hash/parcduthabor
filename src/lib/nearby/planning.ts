import decisions from './decisions.json';
import { getPlace, nearbyPath } from './index';
import { fieldCopy } from './field';
import { nearbyUI } from './ui';
import { visitorDetails } from './visit';
import type { NearbyLocale, Place } from './types';

const plans: Record<string, typeof decisions['saint-melaine']> = decisions;

const words = {
  fr: {
    duration: 'Combien de temps prévoir sur place et par où commencer ?',
    route: 'Comment venir du Thabor et quel arrêt repérer pour le retour ?',
    next: 'Quelle autre visite choisir selon le temps disponible ?',
    note: 'Temps de visite sur place, hors trajet entre les deux étapes.',
    history: 'Que raconte ce lieu sur Rennes ?',
    map: 'Plan et sorties du Thabor', day: 'Rennes en une journée',
  },
  en: {
    duration: 'How long should I allow here and where should I start?',
    route: 'How do I walk here from Thabor and which stop should I look for on the way back?',
    next: 'Which stop should I add with the time I have left?',
    note: 'Allow extra time to walk between stops. Estimates cover the visit itself.',
    history: 'What does this place tell me about Rennes?',
    map: 'Thabor map and exits', day: 'Rennes in one day',
  },
  zh: {
    duration: '现场建议留多久，从哪里开始看？',
    route: '从塔波公园怎么走，返程可查哪个站？',
    next: '按剩余时间，下一站可以怎么选？',
    note: '以下为各景点的建议停留时间，两地之间的路程另计。',
    history: '从这里可以了解雷恩的哪段历史？',
    map: '塔波公园地图与出口', day: '雷恩一日游',
  },
  de: {
    duration: 'Wie viel Zeit brauche ich vor Ort und wo fange ich an?',
    route: 'Wie gehe ich vom Thabor hierher und welche Haltestelle kommt für die Rückfahrt infrage?',
    next: 'Welches Ziel passt in die verbleibende Zeit?',
    note: 'Die Zeiten gelten für den Aufenthalt. Plane den Weg zwischen den Stationen zusätzlich ein.',
    history: 'Was erzählt dieser Ort über Rennes?',
    map: 'Plan und Ausgänge des Thabor', day: 'Rennes an einem Tag',
  },
  it: {
    duration: 'Quanto tempo dedico alla visita e da dove comincio?',
    route: 'Come arrivo a piedi dal Thabor e quale fermata cerco per il ritorno?',
    next: 'Quale tappa posso aggiungere nel tempo che mi resta?',
    note: 'Le stime riguardano la visita sul posto. Aggiungi il tempo per spostarti fra le tappe.',
    history: 'Cosa racconta questo luogo di Rennes?',
    map: 'Mappa e uscite del Thabor', day: 'Rennes in un giorno',
  },
  es: {
    duration: '¿Cuánto tiempo reservo para la visita y por dónde empiezo?',
    route: '¿Cómo llego a pie desde el Thabor y qué parada busco para volver?',
    next: '¿Qué otra parada puedo añadir con el tiempo que me queda?',
    note: 'Los tiempos corresponden a la visita. Añade el trayecto entre las dos paradas.',
    history: '¿Qué cuenta este lugar sobre Rennes?',
    map: 'Mapa y salidas del Thabor', day: 'Rennes en un día',
  },
};

export function visitPlan(place: Place, locale: NearbyLocale) {
  const plan = plans[place.slug];
  const choices = plan.next.map(slug => {
    const other = getPlace(slug);
    if (!other || slug === place.slug) throw new Error(`Invalid pairing: ${place.slug} / ${slug}`);
    return {
      href: nearbyPath(locale, slug),
      name: other.displayNames?.[locale] ?? other.name,
      reason: fieldCopy[slug][locale][0],
      duration: visitorDetails(other, locale, nearbyUI[locale][other.access]).duration,
    };
  });
  return { choices, question: plan.faq[locale], text: words[locale] };
}
