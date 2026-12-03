import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('es', 'cookie-settings');

export default function Page() {
  return <LocalizedLegalPage locale="es" page="cookie-settings" />;
}
