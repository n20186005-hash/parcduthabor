import type { Metadata } from 'next';
import TopicFrame from '@/components/TopicFrame';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { mapSlug, pageAlternates } from '@/lib/alternates';
import { faqSchema } from '@/lib/site';
import { nearbyPath } from '@/lib/nearby';
import { places } from '@/lib/nearby/places';
import { chineseNames } from '@/lib/nearby/names';
import type { NearbyLocale } from '@/lib/nearby/types';
import { mapCopy } from '@/lib/thabor-map';

const mapImage = '/maps/thabor-walks.png';
const officialTourism = 'https://www.tourisme-rennes.com/sortir/';
const park = officialTourism + 'parc-du-thabor/';
const star = 'https://www.star.fr/reseau-star/bus-metro/ligne/b';

type Stop = { place: string; stay: string; map?: string; label?: number; localPage?: string };

const routes: { id: string; colour: string; total: string; stops: [Stop, Stop, Stop]; sources: [string, string][] }[] = [
  {
    id: 'heritage', colour: '#8b4654', total: '50–75 min',
    stops: [
      { place: 'saint-melaine', stay: '15–20', map: 'Église Notre-Dame en Saint-Melaine' },
      { place: 'place-hoche', stay: '10–15' },
      { place: 'parlement-bretagne', stay: '15–25' },
    ],
    sources: [
      ['Notre-Dame en Saint-Melaine', officialTourism + 'eglise-notre-dame-en-saint-melaine/'],
      ['Palais du Parlement de Bretagne', officialTourism + 'parlement-de-bretagne/'],
    ],
  },
  {
    id: 'gardens', colour: '#38704d', total: '70–105 min',
    stops: [
      { place: 'Roseraie du Thabor', stay: '20–30', label: 0, localPage: '/roseraie' },
      { place: 'Jardin botanique du Thabor', stay: '15–25', label: 1, localPage: '/plan' },
      { place: 'parc-oberthur', stay: '20–30' },
    ],
    sources: [['Parc du Thabor', park], ['Parc Oberthür', officialTourism + 'parc-oberthur/']],
  },
  {
    id: 'river', colour: '#245d88', total: '1 h 30 – 2 h 15',
    stops: [
      { place: 'plages-de-baud', stay: '15–20' },
      { place: 'musee-beaux-arts', stay: '10–15', label: 3, map: 'Musée des Beaux-Arts, 20 Quai Émile-Zola' },
      { place: 'jardin-confluence', stay: '15–25' },
    ],
    sources: [
      ['Plages de Baud', officialTourism + 'les-plages-de-baud/'],
      ['Promenade des Bonnets Rouges', 'https://www.tourisme-rennes.com/decouvrir-rennes/sports/running-parcours/'],
      ['Jardin de la Confluence', officialTourism + 'jardin-de-la-confluence/'],
    ],
  },
  {
    id: 'family', colour: '#96531e', total: '2 h 15 – 3 h 15',
    stops: [
      { place: 'Aire de jeux du Thabor', stay: '25–35', label: 2, localPage: '/plan' },
      { place: 'parc-maurepas', stay: '30–40' },
      { place: 'parc-gayeulles', stay: '40–60' },
    ],
    sources: [
      ['Parc de Maurepas', officialTourism + 'parc-de-maurepas/'],
      ['Parc des Gayeulles', officialTourism + 'parc-des-gayeulles/'],
      ['STAR · Métro b', star],
    ],
  },
  {
    id: 'meadows', colour: '#635187', total: '65–100 min',
    stops: [
      { place: 'place-sainte-anne', stay: '10–15' },
      { place: 'parc-tanneurs', stay: '10–20' },
      { place: 'prairies-saint-martin', stay: '30–40' },
    ],
    sources: [
      ['Parc des Tanneurs', officialTourism + 'parc-des-tanneurs/'],
      ['Prairies Saint-Martin', officialTourism + 'les-prairies-saint-martin/'],
    ],
  },
];

function walkingMap(stops: (typeof routes)[number]['stops']) {
  const [start, via, end] = stops.map(({ place, map }) =>
    (map ?? places.find(({ slug }) => slug === place)?.name ?? place) + ', Rennes, France');
  const params = new URLSearchParams({
    api: '1', origin: start, destination: end, waypoints: via, travelmode: 'walking',
  });
  return 'https://www.google.com/maps/dir/?' + params.toString();
}

export function thaborMapMetadata(locale: NearbyLocale): Metadata {
  const { title, description, legend } = mapCopy[locale];
  const alternates = pageAlternates(locale, '/' + mapSlug);
  const image = {
    url: new URL(mapImage, alternates.canonical).href,
    width: 960,
    height: 760,
    alt: legend,
  };
  return {
    title, description, alternates,
    openGraph: {
      type: 'article', title, description, url: alternates.canonical, images: [image],
      locale: { fr: 'fr_FR', en: 'en_GB', zh: 'zh_CN', de: 'de_DE', it: 'it_IT', es: 'es_ES' }[locale],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

const link = 'underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4';
const card = { background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' };
const secondary = { color: 'var(--text-secondary)' };

export default function ThaborTravelMap({ locale }: { locale: NearbyLocale }) {
  const copy = mapCopy[locale];
  const faq = copy.faq.map(([q, a]) => ({ q, a }));

  const article = (
    <>
      <JsonLd data={faqSchema(faq)} />
      <main className="section-padding pt-28">
        <article className="max-w-4xl mx-auto break-words" style={{ color: 'var(--text-primary)' }}>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-tight mb-5">{copy.title}</h1>
          <p className="text-lg mb-4" style={secondary}>{copy.intro}</p>
          <ul className="flex flex-wrap gap-x-5">
            <li><a href={'/' + locale + '/horaires'} className={link + ' inline-flex min-h-12 items-center'}>{copy.parkHours}</a></li>
            <li><a href={'/' + locale + '/acces'} className={link + ' inline-flex min-h-12 items-center'}>{copy.parkAccess}</a></li>
          </ul>
          <figure className="mt-5 mb-12 rounded-xl overflow-hidden" style={card}>
            <img src={mapImage} alt={copy.legend} width={960} height={760} className="w-full h-auto" />
            <figcaption className="p-4 sm:p-6">
              <p aria-hidden="true" style={secondary}>{copy.legend}</p>
              <ul className="grid gap-2 mt-3 sm:grid-cols-2">
                {routes.map(({ id, colour, total }, i) => (
                  <li key={id}>
                    <a href={'#' + id} className={link + ' flex min-h-12 items-center gap-3'}>
                      <span aria-hidden="true" className="shrink-0 rounded-full w-4 h-4" style={{ background: colour }} />
                      <span>{copy.routes[i][0]} · {total}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>

          {routes.map(({ id, colour, stops, sources, total }, i) => {
            const [title, intro, ...details] = copy.routes[i];
            return (
              <section key={id} id={id} className="mb-10 rounded-xl overflow-hidden scroll-mt-24" style={card}>
                <div className="px-4 py-6 sm:p-7" style={{ borderTop: '4px solid ' + colour }}>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">{title} · {total}</h2>
                  <p className="mt-3" style={secondary}>{intro}</p>
                  <ol className="my-5 space-y-5 list-decimal pl-5">
                    {stops.map(({ place, label, localPage, stay }, stop) => {
                      const name = label === undefined
                        ? (locale === 'zh' ? chineseNames[place] : places.find(({ slug }) => slug === place)?.name)
                        : copy.parkStops[label];
                      const href = localPage ? '/' + locale + localPage : nearbyPath(locale, place);
                      return (
                        <li key={place} className="pl-1">
                          <h3 className="font-semibold">
                            <a href={href} className={link}>{name}</a> · {stay} min
                          </h3>
                          <p className="mt-1" style={secondary}>{details[stop]}</p>
                        </li>
                      );
                    })}
                  </ol>
                  <p style={secondary}>{details[3]}</p>
                  <a href={walkingMap(stops)} className={link + ' mt-3 inline-flex min-h-12 items-center font-medium'}>
                    {copy.directions} <span aria-hidden="true" className="ml-2">↗</span>
                  </a>
                  <details className="mt-2">
                    <summary className="cursor-pointer min-h-12 py-3">{copy.sources}</summary>
                    <ul className="list-disc pl-5 space-y-2">
                      {sources.map(([label, href]) => <li key={href}><a href={href} className={link}>{label}</a></li>)}
                    </ul>
                  </details>
                </div>
              </section>
            );
          })}

          <section className="mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">{copy.tipsTitle}</h2>
            <dl className="grid sm:grid-cols-2 gap-4">
              {copy.tips.map(([term, description]) => (
                <div key={term} className="rounded-xl p-4" style={card}>
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-2" style={secondary}>{description}</dd>
                </div>
              ))}
            </dl>
            <a href="https://www.star.fr/" className={link + ' inline-flex min-h-12 items-center mt-2'}>STAR ↗</a>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">{copy.faqTitle}</h2>
            {faq.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-1" style={secondary}>{a}</p>
              </div>
            ))}
          </section>
        </article>
      </main>
    </>
  );

  if (locale === 'de' || locale === 'it' || locale === 'es') {
    return <TopicFrame locale={locale}>{article}</TopicFrame>;
  }
  return <><Header solid />{article}<Footer /></>;
}
