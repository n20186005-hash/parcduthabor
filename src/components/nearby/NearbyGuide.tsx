import mobileAvifPhotos from '@/lib/nearby/mobile-avif.json';
import mobilePhotos from '@/lib/nearby/mobile-photos.json';
import { mobilePhotoMedia, widePhotoMedia } from '@/lib/photo-media';
import ResponsivePhoto from '@/components/ResponsivePhoto';
import photoSizes from '@/lib/photo-sizes.json';
import { photoText } from '@/lib/nearby/photo-text';
import { TopicLinks } from '@/components/TopicRelated';
import indexFaq from '@/lib/nearby/index-faq.json';
import JsonLd from '@/components/JsonLd';
import { faqSchema } from '@/lib/site';
import { visitPlan } from '@/lib/nearby/planning';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { categories, getRelatedPlaces, nearbyPath, nearbyPlaces } from '@/lib/nearby';
import { fieldCopy } from '@/lib/nearby/field';
import { gates, languageNames, nearbyUI } from '@/lib/nearby/ui';
import { guideLabels, visitorDetails } from '@/lib/nearby/visit';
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
          <Link href={`/${locale}`} prefetch={slug ? false : undefined} className="font-display text-xl font-semibold" style={ink}>{t.home}</Link>
          {slug && <Link href={nearbyPath(locale)} prefetch={false} className="underline" style={accent}>{t.all}</Link>}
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
      <div className="mx-auto mt-5 max-w-6xl border-t pt-5 text-sm" style={subdued}>
        <p>© {new Date().getFullYear()} Parc du Thabor · {guideLabels.rights[locale]}</p>
        <p className="mt-2">{guideLabels.independent[locale]}</p>
        <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <Link href={`/${locale}/privacy-policy`} className="underline">{guideLabels.privacy[locale]}</Link>
          <Link href={`/${locale}/terms-of-service`} className="underline">{guideLabels.terms[locale]}</Link>
          <Link href={`/${locale}/cookie-settings`} className="underline">{guideLabels.cookies[locale]}</Link>
        </nav>
      </div>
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
      <nav aria-label={t.heading} className="mb-6 flex flex-wrap gap-x-5 gap-y-3 text-sm" style={accent}>
        {categories.map(category => (
          <a href={`#${category}`} key={category} className="underline">
            {t[category]} ({nearbyPlaces.filter(p => p.category === category).length})
          </a>
        ))}
      </nav>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div key={category} className="rounded-xl p-5" style={panel}>
            {home
              ? <h3 id={category} className="font-display scroll-mt-24 text-xl font-semibold" style={ink}>
                  <Link href={`${nearbyPath(locale)}#${category}`} className="underline">{t[category]}</Link>
                </h3>
              : <h2 id={category} className="font-display scroll-mt-5 text-xl font-semibold" style={ink}>{t[category]}</h2>}
            <ul className="mt-4 grid gap-3 text-sm">
              {nearbyPlaces.filter((place) => place.category === category).map((place) => (
                <li key={place.slug}>
                  <Link href={nearbyPath(locale, place.slug)} prefetch={false} style={accent} className="hover:underline">
                    {place.displayNames?.[locale] ?? place.name}
                  </Link>
                  {!home && <p className="mt-1 leading-relaxed" style={subdued}>{fieldCopy[place.slug][locale][0]}</p>}
                </li>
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
          <p className="mb-5 max-w-2xl text-lg" style={subdued}>{t.intro}</p>
          <TopicLinks locale={locale} />
        </div>
      </section>
      <NearbyCards locale={locale} />
      <section id="faq" className="section-padding">
        <div className="mx-auto max-w-4xl">
          <JsonLd data={faqSchema(indexFaq[locale])} />
          <h2 className="font-display mb-4 text-2xl font-semibold" style={ink}>{t.faq}</h2>
          {indexFaq[locale].map(({ q, a }) => (
            <details key={q} className="mb-2 rounded-xl p-4" style={panel}>
              <summary className="cursor-pointer font-semibold" style={ink}>{q}</summary>
              <p className="mt-2 leading-relaxed" style={subdued}>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  </GuideFrame>;
}

function mapsUrl(query: string) {
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query });
}

function GuideSection({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return <section id={id}>
    <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{title}</h2>
    <div className="max-w-3xl leading-relaxed">{children}</div>
  </section>;
}

export function NearbyArticle({ locale, place }: { locale: NearbyLocale; place: Place }) {
  const t = nearbyUI[locale];
  const copy = place.copy[locale];
  const [tagline, introduction, firstStop, secondStop, question, answer, practicalTip] = fieldCopy[place.slug][locale];
  const sentence = locale === 'zh' ? /[。！？]/u : /[.!?](?=\s)/u;
  const boundary = introduction.search(sentence) + 1;
  const lead = boundary ? introduction.slice(0, boundary) : introduction;
  const detail = introduction.slice(boundary).trim();
  const gate = gates[place.gate];
  const waypoint = place.waypoint === gate || place.waypoint === place.name || place.waypoint === place.location ? '' : place.waypoint;
  const start = `${gate}, Parc du Thabor, Rennes`;
  const destination = `${place.name}, ${place.location}, Rennes, France`;
  const directions = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
    api: '1',
    origin: start,
    destination,
    travelmode: 'walking',
    ...(waypoint ? { waypoints: `${waypoint}, Rennes` } : {}),
  });
  const labels = (key: keyof typeof guideLabels) => guideLabels[key][locale];
  const info = visitorDetails(place, locale, t[place.access]);
  const related = getRelatedPlaces(place);
  const photo = photoText(place, locale);
  const imageSize = photoSizes.nearby[place.slug as keyof typeof photoSizes.nearby];
  // Use the original display width, capped by the existing 30rem height limit.
  const displayWidth = Math.min(imageSize.width, Math.floor(480 * imageSize.width / imageSize.height));
  const sizes = `(min-width: 1024px) min(calc(50vw - 48px), ${displayWidth}px), (min-width: 768px) min(calc(100vw - 64px), ${displayWidth}px), min(calc(100vw - 48px), ${displayWidth}px)`;
  const mobileSrcSet = mobilePhotos[place.slug as keyof typeof mobilePhotos];
  const mobileAvifSrcSet = mobileAvifPhotos[place.slug as keyof typeof mobileAvifPhotos];
  const localName = place.displayNames?.[locale] ?? place.name;
  const map = mapsUrl(destination);
  const route = [
    `${labels('stepStart')} · ${gate}`,
    ...(waypoint ? [`${labels('stepVia')} · ${waypoint}`] : []),
    `${labels('stepArrive')} · ${place.slug === 'saint-melaine' ? localName : place.location}`,
  ];
  const { choices, question: decision, text } = visitPlan(place, locale);
  const options = choices.map(choice => ({
    ...choice,
    detail: ` · ${choice.duration} — ${choice.reason}`,
  }));
  const questions = [
    { q: question, a: answer },
    decision,
    { q: text.duration, a: `${info.duration} — ${firstStop}` },
    { q: labels('qSee'), a: copy.highlights },
    { q: text.history, a: copy.history },
    { q: text.route, a: `${route.join(' → ')}${locale === 'zh' ? '。' : '. '}${labels('transit')} · ${info.stop}` },
    { q: labels('qPhoto'), a: copy.photo },
    { q: text.next, a: [text.note, ...options.map(o => o.name + o.detail)].join(' ') },
  ];
  const marketSource = ['place-hoche', 'place-sainte-anne', 'mail-francois-mitterrand'].includes(place.slug)
    ? 'https://www.tourisme-rennes.com/infos-pratiques/marches-rennes-metropole/'
    : undefined;
  return <GuideFrame locale={locale} slug={place.slug}>
    <main style={subdued}>
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold" style={accent}>{t[place.category]} · Rennes</p>
            <h1 className="font-display mb-4 text-4xl font-semibold sm:text-6xl" style={ink}>{localName}</h1>
            {localName !== place.name && <p className="mb-3">{place.name}</p>}
            <p className="mb-4 text-lg leading-relaxed">{tagline}</p>
            <p className="mb-2 font-semibold">{info.hours}</p>
            {place.slug === 'champs-libres' && <p className="mb-2">{decision.a}</p>}
            <p className="mb-5 text-lg">{place.location} · Rennes</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href={map} className="font-semibold underline" style={accent}>{t.destination} ↗</a>
              <a href="#reviews" className="font-semibold underline" style={accent}>{labels('mapRatings')}</a>
            </div>
          </div>
          {place.image ? <figure>
            {(mobileSrcSet || mobileAvifSrcSet) && <>
              <link rel="preload" as="image" media={mobilePhotoMedia} type={mobileAvifSrcSet ? "image/avif" : undefined} imageSrcSet={mobileAvifSrcSet || mobileSrcSet} imageSizes={sizes} fetchPriority="high" />
              <link rel="preload" as="image" media={widePhotoMedia} imageSrcSet={imageSize.srcSet} imageSizes={sizes} fetchPriority="high" />
            </>}
            <ResponsivePhoto
              src={place.image.url}
              srcSet={imageSize.srcSet}
              mobileSrcSet={mobileSrcSet}
              mobileAvifSrcSet={mobileAvifSrcSet}
              sizes={sizes}
              width={imageSize.width}
              height={imageSize.height}
              style={{ width: displayWidth }}
              alt={photo.alt}
              decoding="async"
              fetchPriority="high"
              className="mx-auto h-auto max-h-[30rem] max-w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-2 text-sm">
              <span className="block">{photo.caption}</span>
              <a className="underline" href={place.image.source}>{place.image.credit}</a>
              {' · '}<a className="underline" href={place.image.licenseUrl}>{place.image.license}</a>
            </figcaption>
          </figure> : null}
        </div>
      </section>
      <div className="section-padding">
        <div className="mx-auto grid max-w-5xl gap-9">
          <GuideSection title={labels('intro')}>
            <p>{lead}</p>
            {place.manager && <p className="mt-3"><strong>{t.management}</strong> · {place.manager}</p>}
          </GuideSection>
          <GuideSection title={t.visit}>
            <p>{copy.visit}</p>
            <p className="mt-2"><strong>{labels('duration')}</strong> · {info.duration}</p>
          </GuideSection>
          <GuideSection title={labels('features')}><p>{copy.highlights}</p></GuideSection>
          <GuideSection title={labels('about')}><p>{copy.history}</p></GuideSection>
          <GuideSection title={labels('facts')}>
            <dl className="grid gap-3 rounded-xl p-5 sm:grid-cols-[10rem_1fr]" style={panel}>
              <dt className="font-semibold">{labels('type')}</dt><dd>{t[place.category]}</dd>
              <dt className="font-semibold">{labels('address')}</dt><dd>{place.location} · Rennes</dd>
              <dt className="font-semibold">{labels('hours')}</dt><dd>{info.hours}</dd>
              <dt className="font-semibold">{labels('price')}</dt><dd>{info.price}</dd>
              <dt className="font-semibold">{labels('duration')}</dt><dd>{info.duration}</dd>
              {info.stop && <><dt className="font-semibold">{labels('transit')}</dt><dd>{info.stop}</dd></>}
            </dl>
          </GuideSection>
          <GuideSection title={labels('hours')}>
            {info.hours.includes(' · ')
              ? <ul className="mb-2 list-disc space-y-1 pl-6">{info.hours.split(' · ').map((period) => <li key={period}>{period}</li>)}</ul>
              : <p className="mb-2">{info.hours}</p>}
            <a href={info.link} className="underline" style={accent}>{labels('official')} ↗</a>
          </GuideSection>
          <GuideSection title={labels('price')}><p>{info.price}</p></GuideSection>
          <GuideSection title={labels('transport')}>
            {info.stop && <p className="mb-2">{labels('transit')} · {info.stop}</p>}
            <div className="flex flex-wrap gap-4">
              <a href={directions} className="underline" style={accent}>{t.walking} ↗</a>
              <a href="https://www.star.fr/se-deplacer/plans-du-reseau" className="underline" style={accent}>STAR · Rennes ↗</a>
            </div>
          </GuideSection>
          {boundary > 0 && detail && <GuideSection title={labels('discover')}><p>{detail}</p></GuideSection>}
          <GuideSection title={labels('route')}>
            <ol className="list-decimal space-y-2 pl-6">
              {route.map((step) => <li key={step}>{step}</li>)}
              <li>{firstStop}</li>
              <li>{secondStop}</li>
            </ol>
          </GuideSection>
          <GuideSection title={labels('notes')}>
            {practicalTip && <p className="mb-2">{practicalTip}</p>}
            <p>{t[place.access]}</p>
          </GuideSection>
          <GuideSection title={t.photo}><p>{copy.photo}</p></GuideSection>
          <GuideSection title={labels('stay')}><p>{info.stay}</p></GuideSection>
          <GuideSection id="reviews" title={labels('reviews')}>
            <a href={map} className="underline" style={accent}>{labels('readReviews')} ↗</a>
          </GuideSection>
          <section className="rounded-xl p-5" style={panel}>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.gettingThere}</h2>
            <p className="mb-2">{place.location} · Rennes, France</p>
            <p><strong>{t.start}</strong> · {gate} → {[waypoint, place.name].filter(Boolean).join(' → ')}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a href={directions} className="underline" style={accent}>{t.walking} ↗</a>
              <a href={map} className="underline" style={accent}>{t.destination} ↗</a>
              <a href={mapsUrl('Rennes, Ille-et-Vilaine, Bretagne, France')} className="underline" style={accent}>{t.around} ↗</a>
              <Link href={`/${locale}/plan`} className="underline" style={accent}>{text.map}</Link>
              <Link href={`/${locale}/visiter-rennes-1-jour`} className="underline" style={accent}>{text.day}</Link>
            </div>
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.faq}</h2>
            <JsonLd data={faqSchema(questions)} />
            {questions.map(({ q, a }) => (
              <details key={q} className="mb-2 rounded-xl p-4" style={panel}>
                <summary className="cursor-pointer font-semibold" style={ink}>{q}</summary>
                <p className="mt-2">{q === text.next ? <>
                  {text.note}
                  {options.map(o => <span key={o.href} className="mt-2 block">
                    {' '}<Link href={o.href} className="underline" style={accent}>{o.name}</Link>{o.detail}
                  </span>)}
                </> : a}</p>
              </details>
            ))}
          </section>
          <section>
            <h2 className="font-display mb-3 text-2xl font-semibold" style={ink}>{t.sources}</h2>
            <ul className="list-inside list-disc">
              {Array.from(new Set([info.link, place.source, place.source2, marketSource])).filter((url): url is string => Boolean(url)).map((url) => (
                <li key={url}><a href={url} className="underline" style={accent}>{new URL(url).hostname.replace(/^www\./, '')} ↗</a></li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display mb-4 text-2xl font-semibold" style={ink}>{labels('moreNearby')}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {related.map((other) => <li key={other.slug} className="rounded-xl p-4" style={panel}>
                <Link href={nearbyPath(locale, other.slug)} className="font-semibold underline" style={accent}>
                  {other.displayNames?.[locale] ?? other.name}
                </Link>
                <p className="mt-2 text-sm">{fieldCopy[other.slug][locale][0]}</p>
              </li>)}
            </ul>
            <nav className="mt-4 flex flex-wrap gap-4">
              <Link href={nearbyPath(locale)} className="underline" style={accent}>{t.all} →</Link>
              <Link href={`/${locale}`} className="underline" style={accent}>{t.home}</Link>
            </nav>
          </section>
        </div>
      </div>
    </main>
  </GuideFrame>;
}
