import { legalAlternates } from '@/components/legal/LocalizedLegalPage';
import { setRequestLocale } from 'next-intl/server';
import PrivacyContent from '@/components/legal/PrivacyContent';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: legalAlternates(locale, 'privacy-policy') };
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
