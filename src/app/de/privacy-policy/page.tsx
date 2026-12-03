import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('de', 'privacy-policy');

export default function Page() {
  return <LocalizedLegalPage locale="de" page="privacy-policy" />;
}
