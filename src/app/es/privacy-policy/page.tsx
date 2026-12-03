import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('es', 'privacy-policy');

export default function Page() {
  return <LocalizedLegalPage locale="es" page="privacy-policy" />;
}
