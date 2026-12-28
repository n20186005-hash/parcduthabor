import ThaborMapEntry from '@/components/ThaborMapEntry';
import ParkWalk from '@/components/ParkWalk';
import { NearbyCards } from '@/components/nearby/NearbyGuide';
import type { NearbyLocale } from '@/lib/nearby/types';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import JsonLd from '@/components/JsonLd';
import { faqSchema, touristAttractionSchema } from '@/lib/site';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import LandmarksSection from '@/components/LandmarksSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import HotelsSection from '@/components/HotelsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import WeatherSection from '@/components/WeatherSection';
import SeasonalGuideSection from '@/components/SeasonalGuideSection';
import VisitPlansSection from '@/components/VisitPlansSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import ResponsibilitySection from '@/components/ResponsibilitySection';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getTranslations({ locale });
  const questions = messages.raw('faq.items') as { q: string; a: string }[];

  return (
    <>
      <JsonLd data={touristAttractionSchema(messages('seo.jsonLdDescription'))} />
      <JsonLd data={faqSchema(questions)} />
      <Header />
      <main>
        <Hero />
        <Intro />
        <InfoSection />
        <BasicInfo />
        <WeatherSection />
        <SeasonalGuideSection />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <ThaborMapEntry locale={locale as NearbyLocale} />
        <ParkWalk locale={locale as NearbyLocale} />
        <RouteSection />
        <VisitPlansSection />
        <LandmarksSection />
        <PhotoSpotsSection />
        <HotelsSection />
        <FacilitiesSection />
        <NearbyCards locale={locale as NearbyLocale} home />
        <Gallery />
        <Reviews />
        <FaqSection />
        <SourcesSection />
        <ResponsibilitySection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
