import { legalMetadata } from '@/components/legal/LocalizedLegalPage';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import TermsContent from '@/components/legal/TermsContent';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'terms' });
  const description = (t.raw('sections') as { heading: string }[]).map(section => section.heading).join(' · ');
  return legalMetadata(locale, 'terms-of-service', t('title'), description);
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TermsContent />;
}
