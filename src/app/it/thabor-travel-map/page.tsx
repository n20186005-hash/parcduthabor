import ThaborTravelMap, { thaborMapMetadata } from '@/components/ThaborTravelMap';

export const metadata = thaborMapMetadata('it');

export default function Page() {
  return <ThaborTravelMap locale="it" />;
}
