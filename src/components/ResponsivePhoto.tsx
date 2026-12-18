'use client';

import type { ComponentPropsWithoutRef } from 'react';
import { mobilePhotoMedia } from '@/lib/photo-media';

type Props = ComponentPropsWithoutRef<'img'> & {
  src: string;
  srcSet: string;
  mobileSrcSet?: string;
};

function recoverOriginal(image: HTMLImageElement) {
  // The existing src is the original JPEG. Removing srcset lets the browser
  // request it and prevents an endless retry if the JPEG also fails.
  image.removeAttribute('srcset');
  if (image.parentElement?.tagName === 'PICTURE') {
    image.parentElement.querySelector('source')?.removeAttribute('srcset');
  }
}

function recoverBeforeHydration(image: HTMLImageElement | null) {
  // A fast error response may arrive before React can attach the error handler.
  if (image?.complete && image.naturalWidth === 0) {
    recoverOriginal(image);
  }
}

export default function ResponsivePhoto({ mobileSrcSet, ...props }: Props) {
  const image = <img {...props} ref={recoverBeforeHydration} onError={event => recoverOriginal(event.currentTarget)} />;
  return mobileSrcSet ? (
    <picture className="contents">
      <source media={mobilePhotoMedia} srcSet={mobileSrcSet} sizes={props.sizes} />
      {image}
    </picture>
  ) : image;
}
