import type { Metadata } from 'next';
import TopicFrame from './TopicFrame';
import Header from './Header';
import Footer from './Footer';
import TopicRelated, { type Topic } from './TopicRelated';
import RennesWalkingTour from './RennesWalkingTour';
import { pageAlternates } from '@/lib/alternates';
import { SITE } from '@/lib/site';
import { getPlace } from '@/lib/nearby';
import en from '@/lib/topics/en.json';
import zh from '@/lib/topics/zh.json';
import de from '@/lib/topics/de.json';
import it from '@/lib/topics/it.json';
import es from '@/lib/topics/es.json';

const content = { en, zh, de, it, es };
type Language = keyof typeof content;
type Copy = typeof en;

export function topicMetadata(locale: Language, slug: Topic): Metadata {
  const page = content[locale].pages[slug];
  const alternates = pageAlternates(locale, '/' + slug);
  const title = page.title + (slug.includes('rennes') ? ' | Parc du Thabor' : locale === 'zh' ? ' | 雷恩' : ' | Rennes');
  const itinerary = slug === 'visiter-rennes-1-jour';
  const images = itinerary ? [] : slug === 'roseraie'
    ? [{ url: SITE.baseUrl + '/gallery/parc-du-thabor-3.jpg', alt: content[locale].rose.alt }]
    : [SITE.baseUrl + SITE.heroImagePath];
  return {
    title, description: page.body, alternates,
    openGraph: { title, description: page.body, url: alternates.canonical, images },
    twitter: { card: itinerary ? 'summary' : 'summary_large_image', title, description: page.body, images },
  };
}

const primary = { color: 'var(--text-primary)' };
const secondary = { color: 'var(--text-secondary)' };
const accent = { color: 'var(--accent)' };
const card = { background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' };
const note = { ...card, borderColor: 'var(--accent)' };

function Hours({ data: h }: { data: Copy['hours'] }) {
  const periods = [h.autumn, h.spring, h.summer, h.september];
  return <>
    <h2 className="font-medium text-lg mb-4" style={primary}>{h.title}</h2>
    <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
      <table className="w-full text-left">
        <thead><tr style={{ background: card.background }}>
          {[h.period, h.hours].map(label => <th key={label} className="px-5 py-3 text-sm font-medium" style={secondary}>{label}</th>)}
        </tr></thead>
        <tbody>{periods.map((period, i) => (
          <tr key={period} style={{ borderTop: card.border }}>
            <td className="px-5 py-3 text-sm" style={primary}>{period}</td>
            <td className="px-5 py-3 text-sm font-semibold whitespace-nowrap" style={primary}>07:30 – {['18:30', '20:00', '20:30', '20:00'][i]}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
    <div className="rounded-xl p-5 mt-6 flex items-start gap-4" style={card}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" className="flex-shrink-0 mt-0.5">
        <path d="M3 12h18M12 3v18" /><circle cx="12" cy="12" r="9" />
      </svg>
      <div><p className="text-sm font-medium" style={primary}>{h.orangery}</p><p className="text-sm" style={secondary}>{h.note}</p></div>
    </div>
    <p className="mt-6 text-sm" style={{ color: 'var(--text-muted)' }}>
      <a href="https://environnement-sante.metropole.rennes.fr/parcs-et-jardins-de-la-metropole/" className="underline">{h.source}</a> · {h.weather}
    </p>
  </>;
}

function Cards({ items }: { items: Copy['zones'] }) {
  return <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
    {items.map(item => <div key={item.title} className="rounded-xl p-6" style={card}>
      <h2 className="font-medium mb-2" style={primary}>{item.title}</h2>
      <p className="text-sm" style={secondary}>{item.body}</p>
    </div>)}
  </div>;
}

function Parking({ data: p }: { data: Copy['parking'] }) {
  return <div className="rounded-xl p-6 mt-6" style={note}>
    <h2 className="font-medium mb-3" style={primary}>{p.title}</h2>
    <p className="text-sm" style={secondary}>{p.body}</p>
    <p className="text-sm mt-4" style={secondary}>
      <strong style={primary}>{p.address}</strong> · {SITE.streetAddress}, {SITE.postalCode} {SITE.city}<br />
      <strong style={primary}>{p.phone}</strong> · {SITE.phone}
    </p>
    <p className="mt-4"><a href={SITE.mapsShareUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:underline" style={accent}>{p.map} →</a></p>
  </div>;
}

function Roses({ data: rose }: { data: Copy['rose'] }) {
  return <>
    <div className="rounded-xl overflow-hidden mb-10 border" style={{ borderColor: 'var(--border-color)' }}>
      <img src="/gallery/parc-du-thabor-3.jpg" alt={rose.alt} className="w-full h-72 object-cover" loading="lazy" />
    </div>
    <h2 className="font-display text-2xl font-semibold mb-4" style={primary}>{rose.title}</h2>
    <p className="text-base mb-8" style={secondary}>{rose.body}</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {rose.lists.map(list => <div key={list.title} className="rounded-xl p-6" style={card}>
        <h3 className="font-medium mb-2" style={primary}>{list.title}</h3>
        <ul className="text-sm list-disc pl-5" style={secondary}>{list.items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}
    </div>
  </>;
}

const groups = [
  ['thabor', 'parc-gayeulles'],
  ['parlement-bretagne', 'cathedrale-saint-pierre', 'portes-mordelaises'],
  ['champs-libres', 'musee-beaux-arts', 'couvent-jacobins', 'opera'],
  ['marche-des-lices', 'prairies-saint-martin'],
];

function City({ locale, city }: { locale: Language; city: Copy['city'] }) {
  return <>
    <div className="space-y-10">
      {groups.map((slugs, i) => <div key={city.groups[i]}>
        <h2 className="font-display text-2xl font-semibold mb-4" style={primary}>{city.groups[i]}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {slugs.map(slug => {
            const place = getPlace(slug);
            if (!place && slug !== 'thabor') throw new Error('Unknown place ' + slug);
            const href = place ? `/${locale}/alentours/${slug}` : `/${locale}`;
            return <div key={slug} className="rounded-xl p-6" style={card}>
              <h3 className="font-medium mb-2" style={primary}>
                <a href={href} className="underline hover:no-underline">{place?.displayNames?.[locale] ?? place?.name ?? (locale === 'zh' ? '塔波公园' : SITE.fullName)}</a>
              </h3>
              <p className="text-sm" style={secondary}>{place ? place.copy[locale].highlights : city.park}</p>
            </div>;
          })}
        </div>
      </div>)}
    </div>
    <div className="rounded-xl p-6 mt-8" style={note}>
      <h2 className="font-medium mb-3" style={primary}>{city.title}</h2>
      <p className="text-sm" style={secondary}>{city.body}</p>
    </div>
  </>;
}

function Checklist({ list, ordered = false }: { list: Copy['loop']; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return <div className="rounded-xl p-6 mt-8" style={note}>
    <h2 className="font-medium mb-3" style={primary}>{list.title}</h2>
    <List className={ordered ? 'list-decimal pl-5 text-sm space-y-1' : 'list-disc pl-5 text-sm space-y-1'} style={secondary}>
      {list.items.map(item => <li key={item}>{item}</li>)}
    </List>
  </div>;
}

function Itinerary({ data, locale }: { data: Copy; locale: Language }) {
  return <>
    <ol className="space-y-5">
      {data.steps.map((step, i) => <li key={step.title} className="rounded-xl p-6 flex gap-5" style={card}>
        <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold"
          style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}>{i + 1}</div>
        <div>
          <p className="text-xs font-medium mb-1" style={accent}>{['09:00 – 12:00', '12:00 – 14:00', '14:00 – 17:00', '17:00 – 19:00', '19:00 +'][i]}</p>
          <h2 className="font-medium mb-1" style={primary}>{step.title}</h2>
          <p className="text-sm" style={secondary}>{step.body}</p>
        </div>
      </li>)}
    </ol>
    <RennesWalkingTour locale={locale} />
    <Checklist list={data.tips} />
  </>;
}

export default function TopicPage({ locale, slug }: { locale: Language; slug: Topic }) {
  const data = content[locale];
  const page = data.pages[slug];
  const article = (
    <main>
      <section className="section-padding pt-28">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm font-medium mb-2" style={accent}>Parc du Thabor · Rennes</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4" style={primary}>{page.title}</h1>
          <p className="text-lg mb-10" style={secondary}>{page.body}</p>
          {slug === 'horaires' && <Hours data={data.hours} />}
          {slug === 'acces' && <><Cards items={data.access} /><Parking data={data.parking} /></>}
          {slug === 'roseraie' && <Roses data={data.rose} />}
          {slug === 'plan' && <><Cards items={data.zones} /><Checklist list={data.loop} ordered /></>}
          {slug === 'que-faire-a-rennes' && <City locale={locale} city={data.city} />}
          {slug === 'visiter-rennes-1-jour' && <Itinerary data={data} locale={locale} />}
        </div>
      </section>
      <TopicRelated locale={locale} current={slug} />
    </main>
  );
  if (locale === 'en' || locale === 'zh') return <><Header solid />{article}<Footer /></>;
  return <TopicFrame locale={locale}>{article}</TopicFrame>;
}
