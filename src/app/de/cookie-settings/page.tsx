import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('de', 'cookie-settings');

export default function Page() {
  return <LocalizedLegalPage locale="de" page="cookie-settings" />;
}
