import React, { useState, useRef, useEffect } from 'react';

interface GalleryCoverImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Renders an event gallery cover image and automatically focuses on the top
 * edge (`object-top`) whenever the image has a portrait orientation.
 */
export const GalleryCoverImage: React.FC<GalleryCoverImageProps> = ({
  src,
  alt,
  className = '',
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isPortrait, setIsPortrait] = useState(false);

  const checkOrientation = (img: HTMLImageElement | null) => {
    if (!img || img.naturalWidth === 0) return;
    setIsPortrait(img.naturalHeight > img.naturalWidth);
  };

  useEffect(() => {
    setIsPortrait(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      checkOrientation(img);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      draggable={false}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onLoad={(e) => checkOrientation(e.currentTarget)}
      className={`${className} protected-media ${isPortrait ? 'object-top' : 'object-center'}`}
    />
  );
};
