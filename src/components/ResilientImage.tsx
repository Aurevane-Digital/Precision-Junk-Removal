import { useEffect, useRef, useState } from 'react';
import { Truck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackClassName = '',
  loading = 'eager',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1C1C20] via-[#141416] to-[#0B0B0D] text-[#A1A1AA] px-4 text-center ${fallbackClassName || className}`}
      >
        <Truck className="w-7 h-7 text-[#DC2626]/80" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="font-headline text-xs uppercase tracking-wider text-[#FAFAFA]/80">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`${className} transition-opacity duration-150 ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
