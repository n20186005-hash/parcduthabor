import { gallery } from '@/messages/es.json';
import { pageAlternates } from '@/lib/alternates';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { touristAttractionSchema, heroImageUrl } from '@/lib/site';
import { esContent } from '@/lib/landing-content';
import LandingPageView from '@/components/landing/LandingPageView';

const baseUrl = 'https://parcduthabor.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: esContent.title,
  description: esContent.description,
  alternates: pageAlternates('es'),
  openGraph: {
    title: esContent.title,
    description: esContent.description,
    url: `${baseUrl}/es`,
    siteName: 'Parc du Thabor',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: heroImageUrl(), alt: gallery.altTexts[5] }],
  },
  twitter: {
    card: 'summary_large_image',
    title: esContent.title,
    description: esContent.description,
    images: [{ url: heroImageUrl(), alt: gallery.altTexts[5] }],
  },
  robots: { index: true, follow: true },
};

export default function EsLandingPage() {
  return (
    <>
      <JsonLd data={touristAttractionSchema(esContent.description)} />
      <LandingPageView gallery={gallery} content={esContent} />
    </>
  );
}
