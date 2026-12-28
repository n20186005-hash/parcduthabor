import { mapCopy, mapPath } from '@/lib/thabor-map';
import type { NearbyLocale } from '@/lib/nearby/types';

export default function ThaborMapEntry({ locale }: { locale: NearbyLocale }) {
  return (
    <div className="max-w-5xl mx-auto px-4 my-5">
      <a href={mapPath(locale)} className="inline-flex min-h-12 w-full items-center rounded-lg sm:w-auto border px-4 py-2 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
        {mapCopy[locale].entry} <span aria-hidden="true" className="ml-2">→</span>
      </a>
    </div>
  );
}
