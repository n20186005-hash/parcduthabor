import { heroImageUrl, SITE } from '@/lib/site';
import { pageAlternates } from '@/lib/alternates';
import { NextIntlClientProvider } from 'next-intl';
import de from '@/messages/de.json';
import es from '@/messages/es.json';
import it from '@/messages/it.json';
import CookieSettings from '@/app/[locale]/cookie-settings/CookieSettingsClient';
import Privacy from './PrivacyContent';
import Terms from './TermsContent';

const messages = { de, es, it };
type Locale = keyof typeof messages;
const sections = {
  'privacy-policy': { component: Privacy, namespace: 'privacy' },
  'terms-of-service': { component: Terms, namespace: 'terms' },
  'cookie-settings': { component: CookieSettings, namespace: 'cookieSettings' },
} as const;
type Page = keyof typeof sections;

export function legalMetadata(locale: string, page: Page, title: string, description: string) {
  const alternates = pageAlternates(locale, `/${page}`);
  const images = [heroImageUrl()];
  return {
    title, description, alternates,
    openGraph: { title, description, url: alternates.canonical, siteName: SITE.fullName, images },
    twitter: { card: 'summary_large_image' as const, title, description, images },
  };
}

export function localizedLegalMetadata(locale: Locale, page: Page) {
  const copy = messages[locale][sections[page].namespace];
  const description = 'sections' in copy
    ? copy.sections.map(section => section.heading).join(' · ')
    : copy.description;
  return legalMetadata(locale, page, copy.title, description);
}

export function LocalizedLegalPage({ locale, page }: { locale: Locale; page: Page }) {
  const Content = sections[page].component;
  return <NextIntlClientProvider locale={locale} timeZone="Europe/Paris" messages={messages[locale]}>
    <Content />
  </NextIntlClientProvider>;
}
