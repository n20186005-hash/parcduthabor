import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { categories, getRelatedPlaces, nearbyPath, nearbyPlaces } from '@/lib/nearby';
import { gates, languageNames, nearbyUI } from '@/lib/nearby/ui';
import { nearbyLocales, type NearbyLocale, type Place } from '@/lib/nearby/types';

const ink = { color: 'var(--text-primary)' };
const subdued = { color: 'var(--text-secondary)' };
const accent = { color: 'var(--accent)' };
const panel = { background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' };

function GuideFrame({ locale, slug, children }: { locale: NearbyLocale; slug?: string; children: React.ReactNode }) {
  const t = nearbyUI[locale];
  return <>
    <header className="border-b px-4 py-4" style={panel}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link href={`/${locale}`} className="font-display text-xl font-semibold" style={ink}>{t.home}</Link>
          {slug && <Link href={nearbyPath(locale)} className="underline" style={accent}>{t.all}</Link>}
        </nav>
        <ThemeToggle />
      </div>
    </header>
    {children}
    <footer className="px-4 py-8" style={panel}>
      <nav aria-label={t.language} className="mx-auto flex max-w-6xl flex-wrap gap-4 text-sm">
        {nearbyLocales.map((language) => (
          <Link key={language} lang={language} hrefLang={language} href={nearbyPath(language, slug)}
            aria-current={language === locale ? 'page' : undefined}
            className={language === locale ? 'font-bold underline' : 'underline'} style={accent}>
            {languageNames[language]}
          </Link>
        ))}
      </nav>
    </footer>
  </>;
}

export function NearbyCards({ locale, home = false }: { locale: NearbyLocale; home?: boolean }) {
  const t = nearbyUI[locale];
  return <section id="nearby" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
    <div className="mx-auto max-w-6xl">
      {home && <div className="mb-7">
        <h2 className="font-display mb-3 text-3xl font-semibold" style={ink}>{t.heading}</h2>
        <p className="max-w-2xl" style={subdued}>{t.intro}</p>
      </div>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div key={category} className="rounded-xl p-5" style={panel}>
            {home
              ? <h3 className="font-display text-xl font-semibold" style={ink}>
                  <Link href={`${nearbyPath(locale)}#${category}`} className="underline">{t[category]}</Link>
                </h3>
              : <h2 id={category} className="font-display scroll-mt-5 text-xl font-semibold" style={ink}>{t[category]}</h2>}
            <ul className="mt-4 grid gap-3 text-sm">
              {nearbyPlaces.filter((place) => place.category === category).slice(0, home ? 3 : undefined).map((place) => (
                <li key={place.slug}><Link href={nearbyPath(locale, place.slug)} style={accent} className="hover:underline">{place.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {home && <Link href={nearbyPath(locale)} className="mt-6 inline-block font-semibold underline" style={accent}>{t.all} →</Link>}
    </div>
  </section>;
}

export function NearbyIndex({ locale }: { locale: NearbyLocale }) {
  const t = nearbyUI[locale];
  return <GuideFrame locale={locale}>
    <main>
      <section className="section-padding">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-display mb-4 text-4xl font-semibold sm:text-5xl" style={ink}>{t.heading}</h1>
          <p className="max-w-2xl text-lg" style={subdued}>{t.intro}</p>
        </div>
      </section>
      <NearbyCards locale={locale} />
    </main>
  </GuideFrame>;
}

function mapsUrl(query: string) {
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query });
}

export function NearbyArticle({ locale, place }: { locale: NearbyLocale; place: Place }) {
  const t = nearbyUI[locale];
  const copy = place.copy[locale];
  const start = `${gates[place.gate]}, Parc du Thabor, Rennes`;
  const destination = `${place.name}, ${place.location}, Rennes, France`;
  const directions = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
    api: '1',
    origin: start,
    destination,
    travelmode: 'walking',
    ...(place.waypoint ? { waypoints: `${place.waypoint}, Rennes` } : {}),
  });
  const story = [
    [t.history, copy.history],
    [t.highlight, copy.highlights],
    [t.visit, copy.visit],
    [t.photo, copy.photo],
  ];
  return <GuideFrame locale={locale} slug={place.slug}>
    <main style={subdued}>
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold" style={accent}>{t[place.category]} · Rennes</p>
            <h1 className="font-display mb-4 text-4xl font-semibold sm:text-6xl" style={ink}>{place.name}</h1>
            <p className="mb-5 text-lg">{place.location} · Rennes</p>
            <a href={mapsUrl(destination)} className="font-semibold underline" style={accent}>{t.destination} ↗</a>
          </div>
          {place.image ? <figure>
            <img src={place.image.url} alt={place.name} className="mx-auto max-h-[30rem] max-w-full rounded-2xl object-contain" />
            <figcaption className="mt-2 text-sm">
              <a className="underline" href={place.image.source}>{place.image.credit}</a>
              {' · '}<a className="underline" href={place.image.licenseUrl}>{place.image.license}</a>
            </figcaption>
          </figure> : <div className="flex aspect-[16/7] items-center justify-center rounded-2xl px-4 text-center text-sm" style={panel}>
            {t.placeholder}
          </div>}
        </div>
      </section>
      <div className="section-padding">
        <div className="mx-auto grid max-w-5xl gap-9">
          <section className="rounded-xl p-5" style={panel}>
            <h2 className="font-display mb-2 text-xl font-semibold" style={ink}>{t.management}</h2>
            <p>{place.manager ?? t.unknown}</p>
          </section>
          {story.map(([title, body]) => <section key={title}>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{title}</h2>
            <p className="max-w-3xl leading-relaxed">{body}</p>
          </section>)}
          <section className="rounded-xl p-5" style={panel}>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.gettingThere}</h2>
            <p><strong>{t.start}</strong> · {gates[place.gate]} → {[place.waypoint, place.name].filter(Boolean).join(' → ')}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a href={directions} className="underline" style={accent}>{t.walking} ↗</a>
              <a href={mapsUrl(destination)} className="underline" style={accent}>{t.destination} ↗</a>
              <a href={mapsUrl('Rennes, Ille-et-Vilaine, Bretagne, France')} className="underline" style={accent}>{t.around} ↗</a>
            </div>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.faq}</h2>
            {[[t.qAccess, t[place.access]], [t.qCombine, t.aCombine]].map(([q, a]) => (
              <details key={q} className="mb-2 rounded-xl p-4" style={panel}>
                <summary className="cursor-pointer font-semibold" style={ink}>{q}</summary><p className="mt-2">{a}</p>
              </details>
            ))}
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.sources}</h2>
            <p className="mb-2 text-sm">{t.checked}</p>
            <ul className="list-inside list-disc">
              {[place.source, place.source2].filter((url): url is string => Boolean(url)).map((url) => (
                <li key={url}><a href={url} className="underline" style={accent}>{new URL(url).hostname.replace(/^www\./, '')} ↗</a></li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.related}</h2>
            <ul className="flex flex-wrap gap-4">
              {getRelatedPlaces(place).map((other) => <li key={other.slug}>
                <Link href={nearbyPath(locale, other.slug)} className="underline" style={accent}>{other.name}</Link>
              </li>)}
              <li><Link href={`/${locale}`} className="underline" style={accent}>{t.home}</Link></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  </GuideFrame>;
}
