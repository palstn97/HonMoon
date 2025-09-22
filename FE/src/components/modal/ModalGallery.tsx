// components/common/ModalGallery.tsx
import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

type ModalGalleryProps = {
  open: boolean;
  title?: string;
  images: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const ModalGallery: React.FC<ModalGalleryProps> = ({
  open, title, images, index, onClose, onPrev, onNext
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onPrev, onNext]);

  if (!open) return null;

  const src = images[index];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title || '이미지 미리보기'}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Dialog */}
      <div className="relative z-10 w-full max-w-4xl mx-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white/90 text-lg font-semibold">{title}</h3>
          <button
            aria-label="닫기"
            onClick={onClose}
            className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={src}
            alt=""
            className="w-full max-h-[70vh] object-contain bg-black/5"
            loading="lazy"
            decoding="async"
          />

          {/* Prev / Next */}
          <button
            onClick={onPrev}
            aria-label="이전"
            className={clsx(
              'absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full',
              'bg-white/80 hover:bg-white shadow'
            )}
          >
            <ChevronLeft className="w-6 h-6 text-amber-900" />
          </button>
          <button
            onClick={onNext}
            aria-label="다음"
            className={clsx(
              'absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full',
              'bg-white/80 hover:bg-white shadow'
            )}
          >
            <ChevronRight className="w-6 h-6 text-amber-900" />
          </button>
        </div>

        {/* Pager */}
        <div className="mt-3 text-center text-white/80 text-sm">
          {index + 1} / {images.length}
        </div>
      </div>
    </div>
  );
};

export default ModalGallery;
