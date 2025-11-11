/**
 * OptimizedImage Component
 * Lazy loading, srcset, format negotiation (WebP/AVIF)
 */

import React, { useState } from 'react';

export function OptimizedImage({
  src,
  alt,
  title,
  width,
  height,
  className,
  loading = 'lazy',
  decoding = 'async',
}) {
  const [imageSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);

  // Generar srcset para responsividad
  const generateSrcSet = (baseSrc) => {
    if (!baseSrc || baseSrc.startsWith('data:')) return '';
    
    const ext = baseSrc.split('.').pop();
    const base = baseSrc.substring(0, baseSrc.lastIndexOf('.'));
    
    return `
      ${base}@1x.${ext} 1x,
      ${base}@2x.${ext} 2x,
      ${base}@3x.${ext} 3x
    `.trim();
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    // Fallback si falla la imagen
    console.warn(`Imagen no encontrada: ${imageSrc}`);
  };

  return (
    <picture>
      {/* WebP para navegadores modernos */}
      <source
        srcSet={generateSrcSet(src.replace(/\.\w+$/, '.webp'))}
        type="image/webp"
      />
      {/* AVIF para máxima compresión */}
      <source
        srcSet={generateSrcSet(src.replace(/\.\w+$/, '.avif'))}
        type="image/avif"
      />
      {/* Fallback original */}
      <img
        src={imageSrc}
        srcSet={generateSrcSet(src)}
        alt={alt}
        title={title}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        className={`${className || ''} ${isLoaded ? 'loaded' : 'loading'}`}
        onLoad={handleLoad}
        onError={handleError}
        style={{
          maxWidth: '100%',
          height: 'auto',
          opacity: isLoaded ? 1 : 0.7,
          transition: 'opacity 0.3s ease',
        }}
      />
    </picture>
  );
}

export default OptimizedImage;
