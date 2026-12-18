import { gallery } from '@/messages/it.json';
import { pageAlternates } from '@/lib/alternates';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { touristAttractionSchema, heroImageUrl } from '@/lib/site';
import { itContent } from '@/lib/landing-content';
import LandingPageView from '@/components/landing/LandingPageView';

const baseUrl = 'https://parcduthabor.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: itContent.title,
  description: itContent.description,
  alternates: pageAlternates('it'),
  openGraph: {
    title: itContent.title,
    description: itContent.description,
    url: `${baseUrl}/it`,
    siteName: 'Parc du Thabor',
    locale: 'it_IT',
    type: 'website',
    images: [{ url: heroImageUrl(), alt: gallery.altTexts[5] }],
  },
  twitter: {
    card: 'summary_large_image',
    title: itContent.title,
    description: itContent.description,
    images: [{ url: heroImageUrl(), alt: gallery.altTexts[5] }],
  },
  robots: { index: true, follow: true },
};

export default function ItLandingPage() {
  return (
    <>
      <JsonLd data={touristAttractionSchema(itContent.description)} />
      <LandingPageView gallery={gallery} content={itContent} />
    </>
  );
}
