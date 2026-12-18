'use client';

import type { ComponentPropsWithoutRef } from 'react';
import { mobilePhotoMedia } from '@/lib/photo-media';

type Props = ComponentPropsWithoutRef<'img'> & {
  src: string;
  srcSet: string;
  mobileSrcSet?: string;
  mobileAvifSrcSet?: string;
};

function recoverImage(image: HTMLImageElement) {
  const picture = image.parentElement?.tagName === 'PICTURE' ? image.parentElement : null;
  const avif = picture?.querySelector('source[type="image/avif"][srcset]');
  if (avif && image.currentSrc.endsWith('.avif')) {
    // Retry with the existing WebP candidates.
    avif.removeAttribute('srcset');
    return;
  }
  // If WebP fails, let the browser request the original JPEG from src.
  image.removeAttribute('srcset');
  picture?.querySelectorAll('source[srcset]').forEach(source => source.removeAttribute('srcset'));
}

function recoverBeforeHydration(image: HTMLImageElement | null) {
  // A fast error response may arrive before React can attach the error handler.
  if (image?.complete && image.naturalWidth === 0) {
    recoverImage(image);
  }
}

export default function ResponsivePhoto({ mobileSrcSet, mobileAvifSrcSet, ...props }: Props) {
  const image = <img {...props} ref={recoverBeforeHydration} onError={event => recoverImage(event.currentTarget)} />;
  return mobileSrcSet || mobileAvifSrcSet ? (
    <picture className="contents">
      {mobileAvifSrcSet && <source type="image/avif" media={mobilePhotoMedia} srcSet={mobileAvifSrcSet} sizes={props.sizes} />}
      {mobileSrcSet && <source media={mobilePhotoMedia} srcSet={mobileSrcSet} sizes={props.sizes} />}
      {image}
    </picture>
  ) : image;
}
