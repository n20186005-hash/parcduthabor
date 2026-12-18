import type { NearbyLocale } from '@/lib/nearby/types';

const labels = {
  fr: ['Photo 1 · Jardin vu du ciel', 'Fichier archivé'],
  en: ['Photo 1 · Garden from above', 'Archived file'],
  zh: ['图 1 · 花园俯瞰', '存档原图'],
  de: ['Foto 1 · Garten aus der Luft', 'Archivdatei'],
  it: ['Foto 1 · Giardino dall’alto', 'File d’archivio'],
  es: ['Foto 1 · Jardín desde el aire', 'Archivo de la foto'],
};

// The archived JPEG retains the photographer and copyright fields lost during
// resizing. The photographer’s site is a portfolio, not a reuse licence.
const archive = 'https://github.com/n20186005-hash/parcduthabor/blob/a127f0d1bfba4558c1de4a2a3e0503eff9afde32/public/gallery/parcduthabor%20%281%29.jpg';

export default function GalleryCredit({ locale, onOpen }: { locale: NearbyLocale; onOpen?: () => void }) {
  const [photo, file] = labels[locale];
  return (
    <p data-gallery-credit="1" className="mt-3 text-balance text-center text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
      <a className="inline-block underline" href="/gallery/parc-du-thabor-1.jpg" onClick={event => {
        if (!onOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        onOpen();
      }}>{photo}</a>
      {' · © 2022 '}
      <a className="inline-block underline" href="https://photomontix.de/">Frank Schulz (Photomontix)</a>
      {' · '}
      <a className="inline-block underline" href={archive}>{file}</a>
    </p>
  );
}
