'use client';

import ResponsivePhoto from '@/components/ResponsivePhoto';
import photoSizes from '@/lib/photo-sizes.json';
import { useEffect, useRef, useState } from 'react';
import type { NearbyLocale } from '@/lib/nearby/types';
import GalleryCredit from './GalleryCredit';

export type GalleryCopy = {
  captions: string[];
  altTexts: string[];
  previous: string;
  next: string;
  close: string;
  subtitle: string;
};

export const photos = Array.from({ length: 17 }, (_, index) => `/gallery/parc-du-thabor-${index + 1}.jpg`);

export function PhotoViewer({ copy, start, closeLightbox }: {
  copy: GalleryCopy;
  start: number;
  closeLightbox: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [currentIndex, setCurrentIndex] = useState(start);
  const goToPrevious = () => setCurrentIndex(i => (i + photos.length - 1) % photos.length);
  const goToNext = () => setCurrentIndex(i => (i + 1) % photos.length);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} onCancel={closeLightbox} aria-label={copy.subtitle}
      className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none border-0 p-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={closeLightbox}
    >
      <button
        onClick={closeLightbox}
        className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
        aria-label={copy.close}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
        className="absolute left-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
        aria-label={copy.previous}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <ResponsivePhoto
        key={currentIndex}
        src={photos[currentIndex]}
        srcSet={photoSizes.gallery[String(currentIndex + 1) as keyof typeof photoSizes.gallery].srcSet}
        sizes="90vw"
        alt={copy.altTexts[currentIndex]}
        className="max-w-[90vw] max-h-[min(85dvh,calc(100dvh-9rem))] object-contain rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        onClick={(e) => { e.stopPropagation(); goToNext(); }}
        className="absolute right-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
        aria-label={copy.next}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div aria-live="polite" className="absolute bottom-4 inset-x-4 text-center text-white text-sm">
        {currentIndex + 1} / {photos.length} · {copy.captions[currentIndex]}
      </div>
    </dialog>
  );
}

export function CreditViewer({ locale, copy }: { locale: NearbyLocale; copy: GalleryCopy }) {
  const [open, setOpen] = useState(false);
  return <>
    <GalleryCredit locale={locale} onOpen={() => setOpen(true)} />
    {open && <PhotoViewer copy={copy} start={0} closeLightbox={() => setOpen(false)} />}
  </>;
}
