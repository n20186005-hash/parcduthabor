'use client';

import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'img'> & {
  src: string;
  srcSet: string;
};

function useOriginal(image: HTMLImageElement) {
  // The existing src is the original JPEG. Removing srcset lets the browser
  // request it and prevents an endless retry if the JPEG also fails.
  image.removeAttribute('srcset');
}

function recoverBeforeHydration(image: HTMLImageElement | null) {
  // A fast error response may arrive before React can attach the error handler.
  if (image?.complete && image.naturalWidth === 0) {
    useOriginal(image);
  }
}

export default function ResponsivePhoto(props: Props) {
  return <img {...props} ref={recoverBeforeHydration} onError={event => useOriginal(event.currentTarget)} />;
}
