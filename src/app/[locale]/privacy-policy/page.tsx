import { legalMetadata } from '@/components/legal/LocalizedLegalPage';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PrivacyContent from '@/components/legal/PrivacyContent';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });
  const description = (t.raw('sections') as { heading: string }[]).map(section => section.heading).join(' · ');
  return legalMetadata(locale, 'privacy-policy', t('title'), description);
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PrivacyContent />;
}
