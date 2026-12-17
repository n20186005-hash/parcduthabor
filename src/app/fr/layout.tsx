import LocaleLayout, { generateMetadata as localeMetadata } from '../[locale]/layout';
export { viewport } from '../[locale]/layout';

// These six pages exist only in French. Keep their paths literal in the
// Worker route manifest while reusing the normal French layout and messages.
const params = Promise.resolve({ locale: 'fr' });

export function generateMetadata() {
  return localeMetadata({ params });
}

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <LocaleLayout params={params}>{children}</LocaleLayout>;
}
