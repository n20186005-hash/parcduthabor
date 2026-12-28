import ThaborTravelMap, { thaborMapMetadata } from '@/components/ThaborTravelMap';

export const metadata = thaborMapMetadata('fr');

export default function Page() {
  return <ThaborTravelMap locale="fr" />;
}
