import { notFound } from 'next/navigation';
import { NearbyArticle } from '@/components/nearby/NearbyGuide';
import { getPlace, nearbyMetadata, nearbyPlaces } from '@/lib/nearby';
import { nearbyLocales, type NearbyLocale } from '@/lib/nearby/types';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

async function getPage(params: Props['params']) {
  const { locale: lang, slug } = await params;
  const locale = lang as NearbyLocale;
  const place = getPlace(slug);
  if (!nearbyLocales.includes(locale) || !place) notFound();
  return { locale, place };
}

export async function generateMetadata({ params }: Props) {
  const { locale, place } = await getPage(params);
  return nearbyMetadata(locale, place);
}

export default async function PlacePage({ params }: Props) {
  const { locale, place } = await getPage(params);
  return <NearbyArticle locale={locale} place={place} />;
}
