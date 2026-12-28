import ThaborTravelMap, { thaborMapMetadata } from '@/components/ThaborTravelMap';

export const metadata = thaborMapMetadata('es');

export default function Page() {
  return <ThaborTravelMap locale="es" />;
}
