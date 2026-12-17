import { topicSlugs } from '@/lib/alternates';
import { nearbyUI } from '@/lib/nearby/ui';
import type { NearbyLocale } from '@/lib/nearby/types';
import { SITE, faqSchema } from '@/lib/site';
import JsonLd from './JsonLd';
import fr from '@/lib/topics/fr-faq.json';
import en from '@/lib/topics/en-faq.json';
import zh from '@/lib/topics/zh-faq.json';
import de from '@/lib/topics/de-faq.json';
import it from '@/lib/topics/it-faq.json';
import es from '@/lib/topics/es-faq.json';

export type Topic = typeof topicSlugs[number];
const questions = { fr, en, zh, de, it, es };
const labels = {
  fr: ['Horaires d’ouverture', 'Comment venir', 'La roseraie', 'Plan du parc', 'Que faire à Rennes', 'Rennes en 1 jour'],
  en: ['Opening hours', 'Getting here', 'Rose garden', 'Park map', 'Things to do in Rennes', 'Rennes in one day'],
  zh: ['开放时间', '交通与入口', '玫瑰园', '园区地图', '雷恩景点', '雷恩一日游'],
  de: ['Öffnungszeiten', 'Anfahrt', 'Rosengarten', 'Lageplan', 'Rennes entdecken', 'Rennes an einem Tag'],
  it: ['Orari', 'Come arrivare', 'Roseto', 'Mappa del parco', 'Cosa fare a Rennes', 'Rennes in un giorno'],
  es: ['Horarios', 'Cómo llegar', 'Rosaleda', 'Mapa del parque', 'Qué hacer en Rennes', 'Rennes en un día'],
};

function links(locale: NearbyLocale) {
  return topicSlugs.map((slug, i) => ({ slug, href: `/${locale}/${slug}`, label: labels[locale][i] }));
}

export function TopicLinks({ locale }: { locale: NearbyLocale }) {
  return <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--accent)' }}>
    {links(locale).map(l => <a key={l.slug} className="underline" href={l.href}>{l.label}</a>)}
  </div>;
}

export default function TopicRelated({ current, locale = 'fr' }: { current: Topic; locale?: NearbyLocale }) {
  const ui = nearbyUI[locale];
  const faq = questions[locale][current];
  const related = [{ slug: 'alentours', href: `/${locale}/alentours`, label: ui.explore }, ...links(locale).filter(l => l.slug !== current)];
  return (
    <>
      <JsonLd data={faqSchema(faq)} />
      <section id="faq" className="section-padding">
        <div className="max-w-4xl mx-auto space-y-3">
          <h2 className="font-display text-2xl font-semibold mb-6">{ui.faq}</h2>
          {faq.map(({ q, a }) => (
            <details key={q} className="rounded-xl p-5" style={{ background: 'var(--bg-tertiary)' }}>
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{a}</p>
            </details>
          ))}
          {current === 'plan' && (
            <p className="text-sm mt-5" style={{ color: 'var(--accent)' }}>
              <a className="underline" href={`/${locale}#map`}>{ui.destination} · Parc du Thabor</a>
              {' · '}<a className="underline" href={SITE.mapsShareUrl}>Google Maps</a>
            </p>
          )}
          <p className="text-sm mt-5" style={{ color: 'var(--text-secondary)' }}>
            <a className="underline" href={SITE.tourismUrl}>Destination Rennes · Thabor</a>
            {' · '}<a className="underline" href="https://environnement-sante.metropole.rennes.fr/parcs-et-jardins-de-la-metropole/">Ville de Rennes</a>
            {' · '}<a className="underline" href="https://www.star.fr/">STAR</a>
          </p>
        </div>
      </section>
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
            {locale === 'fr' ? 'Pages utiles' : ui.related}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map(l => (
              <a key={l.href} href={l.href} className="rounded-xl p-5 block hover:opacity-90"
                style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
                <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>{l.label} →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
