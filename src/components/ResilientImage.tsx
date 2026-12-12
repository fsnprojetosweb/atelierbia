import { useState, type CSSProperties } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle,
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E7D8C3] via-[#F3ECE2] to-[#C6B7A2]/60 p-8 text-center"
      >
        <span className="font-display text-2xl italic text-[#531B24]/80">
          {fallbackTitle || 'Atelier Bia'}
        </span>
        <span className="mt-2 text-xs tracking-wide text-[#6A2931]/75">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      style={style}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
