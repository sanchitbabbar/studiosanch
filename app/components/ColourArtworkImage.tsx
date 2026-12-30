import type { CSSProperties } from 'react';

interface ColourArtworkImageProps {
  src: string;
  alt: string;
  dimensions: { width: number; height: number; background?: boolean };
  className?: string;
  style?: CSSProperties;
  onLoad?: () => void;
  fallbackSrc?: string;
}

// Inline SVG keeps the branding attached to the artwork through letterboxing
// and framing, while preserving the original image as a separate asset.
export default function ColourArtworkImage({ src, alt, dimensions, className, style, onLoad, fallbackSrc }: ColourArtworkImageProps) {
  const { width, height } = dimensions;
  const logoWidth = width * 0.0555;
  const logoHeight = logoWidth * 0.24;
  const paddingX = logoWidth * 0.08;
  const paddingY = logoHeight * 0.17;
  const x = width - width * 0.028 - paddingX - logoWidth;
  const y = height - height * 0.022 - paddingY - logoHeight;

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={alt} className={className} style={style}>
      <title>{alt}</title>
      <image href={src} width={width} height={height} onLoad={onLoad} onError={event => {
        if (fallbackSrc && event.currentTarget.getAttribute('href') !== fallbackSrc) event.currentTarget.setAttribute('href', fallbackSrc);
      }} />
      {dimensions.background !== false && (<rect x={x - paddingX} y={y - paddingY} width={logoWidth + 2 * paddingX} height={logoHeight + 2 * paddingY} fill="#000" fillOpacity={0.65} />)}
      <image href="/icons/sanch-wordmark-white-solid.svg" x={x} y={y} width={logoWidth} height={logoHeight} />
    </svg>
  );
}
