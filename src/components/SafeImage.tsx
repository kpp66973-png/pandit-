import {useState} from 'react';
import {SacredMotif} from './SacredMotif';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3D0B06] via-[#5E0E08] to-[#260704] text-[#F6C453] p-6 text-center ${className}`}
      >
        <SacredMotif className="w-16 h-16 opacity-80" />
        {fallbackTitle && (
          <span className="mt-3 font-display text-sm text-[#FFF6E5] tracking-wide">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
