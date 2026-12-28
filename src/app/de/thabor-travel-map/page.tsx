import ThaborTravelMap, { thaborMapMetadata } from '@/components/ThaborTravelMap';

export const metadata = thaborMapMetadata('de');

export default function Page() {
  return <ThaborTravelMap locale="de" />;
}
