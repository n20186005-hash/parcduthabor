import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('it', 'cookie-settings');

export default function Page() {
  return <LocalizedLegalPage locale="it" page="cookie-settings" />;
}
