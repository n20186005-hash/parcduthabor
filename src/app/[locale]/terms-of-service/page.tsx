import { legalAlternates } from '@/components/legal/LocalizedLegalPage';
import { setRequestLocale } from 'next-intl/server';
import TermsContent from '@/components/legal/TermsContent';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: legalAlternates(locale, 'terms-of-service') };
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
