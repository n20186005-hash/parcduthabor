import ThaborTravelMap, { thaborMapMetadata } from '@/components/ThaborTravelMap';

export const metadata = thaborMapMetadata('zh');

export default function Page() {
  return <ThaborTravelMap locale="zh" />;
}
