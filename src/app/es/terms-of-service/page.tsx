import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('es', 'terms-of-service');

export default function Page() {
  return <LocalizedLegalPage locale="es" page="terms-of-service" />;
}
