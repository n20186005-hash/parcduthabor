import LocaleLayout, { generateMetadata as localeMetadata } from '../[locale]/layout';
export { viewport } from '../[locale]/layout';

// Keep topic paths literal in the Worker manifest.
const params = Promise.resolve({ locale: 'fr' });

export function generateMetadata() {
  return localeMetadata({ params });
}

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <LocaleLayout params={params}>{children}</LocaleLayout>;
}
