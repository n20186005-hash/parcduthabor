import PlacePage, { generateMetadata as metadataFor, generateStaticParams } from '@/app/[locale]/alentours/[slug]/page';

export { generateStaticParams };

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadataFor({ params: Promise.resolve({ ...await params, locale: 'es' }) });
}

export default async function LocalPlacePage({ params }: Props) {
  return <PlacePage params={Promise.resolve({ ...await params, locale: 'es' })} />;
}
