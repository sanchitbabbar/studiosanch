'use client';

import { useEffect, useState } from 'react';

const requestedImages = new Set<string>();
const decodedImages = new Set<string>();

export function warmOriginalImage(src: string, priority: 'low' | 'high' = 'low') {
  if (typeof window === 'undefined' || requestedImages.has(src)) return;
  requestedImages.add(src);
  const image = new Image();
  image.decoding = 'async';
  image.fetchPriority = priority;
  image.onload = async () => {
    try { await image.decode(); } catch { /* The loaded image remains usable. */ }
    decodedImages.add(src);
  };
  image.onerror = () => { requestedImages.delete(src); };
  image.src = src;
}

export default function OriginalArtworkImage({ src, preview, alt }: { src: string; preview: string; alt: string }) {
  const [displaySrc, setDisplaySrc] = useState(() => decodedImages.has(src) ? src : preview);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = 'high';
    image.onload = async () => {
      try { await image.decode(); } catch { /* Keep the browser's loaded image. */ }
      decodedImages.add(src);
      if (active) setDisplaySrc(src);
    };
    image.src = src;
    return () => { active = false; };
  }, [src]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={displaySrc} alt={alt} loading="eager" decoding="async" fetchPriority="high" onError={() => { if (displaySrc !== src) setDisplaySrc(src); }} />
  );
}
