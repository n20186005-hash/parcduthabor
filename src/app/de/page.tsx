import { gallery } from '@/messages/de.json';
import { pageAlternates } from '@/lib/alternates';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { touristAttractionSchema, heroImageUrl } from '@/lib/site';
import { deContent } from '@/lib/landing-content';
import LandingPageView from '@/components/landing/LandingPageView';

const baseUrl = 'https://parcduthabor.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: deContent.title,
  description: deContent.description,
  alternates: pageAlternates('de'),
  openGraph: {
    title: deContent.title,
    description: deContent.description,
    url: `${baseUrl}/de`,
    siteName: 'Parc du Thabor',
    locale: 'de_DE',
    type: 'website',
    images: [{ url: heroImageUrl(), alt: gallery.altTexts[5] }],
  },
  twitter: {
    card: 'summary_large_image',
    title: deContent.title,
    description: deContent.description,
    images: [{ url: heroImageUrl(), alt: gallery.altTexts[5] }],
  },
  robots: { index: true, follow: true },
};

export default function DeLandingPage() {
  return (
    <>
      <JsonLd data={touristAttractionSchema(deContent.description)} />
      <LandingPageView gallery={gallery} content={deContent} />
    </>
  );
}
