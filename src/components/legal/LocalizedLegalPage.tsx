import { NextIntlClientProvider } from 'next-intl';
import { SITE } from '@/lib/site';
import { nearbyLocales } from '@/lib/nearby/types';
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

export function legalAlternates(locale: string, page: Page) {
  const url = (language: string) => `${SITE.baseUrl}/${language}/${page}`;
  return {
    canonical: url(locale),
    languages: { ...Object.fromEntries(nearbyLocales.map(language => [language, url(language)])), 'x-default': url('fr') },
  };
}

export function localizedLegalMetadata(locale: Locale, page: Page) {
  return { title: messages[locale][sections[page].namespace].title, alternates: legalAlternates(locale, page) };
}

export function LocalizedLegalPage({ locale, page }: { locale: Locale; page: Page }) {
  const Content = sections[page].component;
  return <NextIntlClientProvider locale={locale} timeZone="Europe/Paris" messages={messages[locale]}>
    <Content />
  </NextIntlClientProvider>;
}
