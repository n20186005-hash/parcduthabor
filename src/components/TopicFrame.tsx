'use client';

import { NextIntlClientProvider } from 'next-intl';
import { navigation } from '@/lib/topics/navigation';
import Header from './Header';
import Footer from './Footer';

// The standalone locales have no next-intl layout. Supply only the messages
// their navigation needs and keep the article itself server-rendered.
export default function TopicFrame({ locale, children }: {
  locale: keyof typeof navigation;
  children: React.ReactNode;
}) {
  return (
    <NextIntlClientProvider locale={locale} timeZone="Europe/Paris" messages={navigation[locale]}>
      <Header solid />
      {children}
      <Footer />
    </NextIntlClientProvider>
  );
}
