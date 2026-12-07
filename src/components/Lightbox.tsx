import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {GalleryPhoto} from '../data/pujaData';
import {SafeImage} from './SafeImage';

interface LightboxProps {
  items: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({items, activeIndex, onClose, onChange}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onChange((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onChange((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChange]);

  if (activeIndex === null) return null;

  const current = items[activeIndex];
  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="बंद करें"
        className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {items.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChange(prevIndex);
          }}
          aria-label="पिछली तस्वीर"
          className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      <figure
        className="relative max-h-[88vh] max-w-4xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-lg bg-neutral-950 shadow-2xl">
          <SafeImage
            src={current.src}
            alt={current.alt}
            fallbackTitle={current.caption}
            loading="eager"
            className="max-h-[76vh] w-auto max-w-full object-contain"
          />
        </div>
        <figcaption className="mt-4 flex items-center gap-3 text-sm text-neutral-200">
          <span className="font-display text-base text-white">{current.caption}</span>
          {items.length > 1 && (
            <>
              <span aria-hidden="true" className="text-neutral-500">
                ·
              </span>
              <span className="tabular-nums text-xs text-neutral-300">
                {activeIndex + 1} / {items.length}
              </span>
            </>
          )}
        </figcaption>
      </figure>

      {items.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChange(nextIndex);
          }}
          aria-label="अगली तस्वीर"
          className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
