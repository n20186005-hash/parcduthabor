'use client';

import ResponsivePhoto from '@/components/ResponsivePhoto';
import photoSizes from '@/lib/photo-sizes.json';
import GalleryCredit from './GalleryCredit';
import type { NearbyLocale } from '@/lib/nearby/types';
import { useTranslations, useMessages, useLocale } from 'next-intl';
import { useState, useCallback } from 'react';

import { PhotoViewer, photos, type GalleryCopy } from './PhotoViewer';

export default function Gallery() {
  const t = useTranslations('gallery');
  const locale = useLocale() as NearbyLocale;
  const copy = useMessages().gallery as unknown as GalleryCopy;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  }, []);

  const openLightbox = () => setIsLightboxOpen(true);
  const closeLightbox = () => setIsLightboxOpen(false);

  return (
    <>
      <section id="gallery" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
          <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

          <div className="relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {(showAll ? photos : photos.slice(0, 8)).map((src, i) => {
                const image = photoSizes.gallery[String(i + 1) as keyof typeof photoSizes.gallery];
                const featured = i === 0 && !showAll;
                return (
                  <div
                    key={i}
                    className={`gallery-item relative group cursor-pointer ${featured ? 'col-span-2 row-span-2' : ''}`}
                    onClick={() => {
                      setCurrentIndex(i);
                      openLightbox();
                    }}
                  >
                    <ResponsivePhoto
                      src={src}
                      srcSet={image.srcSet}
                      sizes={featured
                        ? '(min-width: 1216px) 568px, (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)'
                        : '(min-width: 1216px) 276px, (min-width: 768px) calc(25vw - 28px), calc(50vw - 30px)'}
                      width={image.width}
                      height={image.height}
                      decoding="async"
                      alt={copy.altTexts[i]}
                      className="w-full h-full object-cover rounded-lg"
                      style={{ minHeight: i === 0 ? '400px' : '180px' }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors rounded-lg flex items-end">
                      <p className="text-white text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        {copy.captions[i]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => { goToPrevious(); openLightbox(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
              aria-label={copy.previous}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={() => { goToNext(); openLightbox(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
              aria-label={copy.next}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <div className="flex justify-center mt-6 gap-4 items-center">
              {!showAll && photos.length > 8 && (
                <button
                  onClick={() => setShowAll(true)}
                  className="text-sm hover:underline font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {t('showAll') || `View All ${photos.length} Photos`}
                </button>
              )}
              {showAll && (
                <button
                  onClick={() => setShowAll(false)}
                  className="text-sm hover:underline font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {t('showLess') || 'Show Less'}
                </button>
              )}
              <a
                href="https://maps.app.goo.gl/2MbuacMsJCxoNKVH8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                {t('viewAll')}
              </a>
            </div>

            {/* Image rights / credit note */}
            <p
              className="mt-6 text-center text-xs leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {t('credit')}
            </p>
            <GalleryCredit locale={locale} />
          </div>
        </div>
      </section>

      {isLightboxOpen && <PhotoViewer copy={copy} start={currentIndex} closeLightbox={closeLightbox} />}
    </>
  );
}
