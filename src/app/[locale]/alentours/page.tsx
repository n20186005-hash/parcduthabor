import { notFound } from 'next/navigation';
import { NearbyIndex } from '@/components/nearby/NearbyGuide';
import { nearbyMetadata } from '@/lib/nearby';
import { nearbyLocales, type NearbyLocale } from '@/lib/nearby/types';

type Props = { params: Promise<{ locale: string }> };

async function getLocale(params: Props['params']) {
  const locale = (await params).locale as NearbyLocale;
  if (!nearbyLocales.includes(locale)) notFound();
  return locale;
}

export async function generateMetadata({ params }: Props) {
  return nearbyMetadata(await getLocale(params));
}

export default async function NearbyPage({ params }: Props) {
  return <NearbyIndex locale={await getLocale(params)} />;
}
