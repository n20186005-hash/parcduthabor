import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('de', 'terms-of-service');

export default function Page() {
  return <LocalizedLegalPage locale="de" page="terms-of-service" />;
}
