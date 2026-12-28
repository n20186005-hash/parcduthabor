import ThaborTravelMap, { thaborMapMetadata } from '@/components/ThaborTravelMap';

export const metadata = thaborMapMetadata('en');

export default function Page() {
  return <ThaborTravelMap locale="en" />;
}
