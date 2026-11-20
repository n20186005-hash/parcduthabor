import { NearbyIndex } from '@/components/nearby/NearbyGuide';
import { nearbyMetadata } from '@/lib/nearby';

export const metadata = nearbyMetadata('de');

export default function NearbyPage() {
  return <NearbyIndex locale="de" />;
}
