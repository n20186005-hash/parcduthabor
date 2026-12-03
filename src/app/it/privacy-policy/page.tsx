import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('it', 'privacy-policy');

export default function Page() {
  return <LocalizedLegalPage locale="it" page="privacy-policy" />;
}
