import { LocalizedLegalPage, localizedLegalMetadata } from '@/components/legal/LocalizedLegalPage';

export const metadata = localizedLegalMetadata('it', 'terms-of-service');

export default function Page() {
  return <LocalizedLegalPage locale="it" page="terms-of-service" />;
}
