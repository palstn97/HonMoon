// components/modal/ModalGallery.tsx
import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Image } from 'lucide-react';
import BaseModal from '../common/BaseModal';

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
  // Arrow key navigation
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onPrev, onNext]);

  const src = images[index];

  return (
    <BaseModal
      isOpen={open}
      onClose={onClose}
      size="lg"
      titleId="gallery-title"
      descId="gallery-desc"
      className="max-w-4xl"
    >
      {/* Header */}
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white">
          <Image className="h-5 w-5" />
        </div>
        <h2 id="gallery-title" className="text-lg font-semibold text-slate-900">
          {title || '이미지 미리보기'}
        </h2>
        <p id="gallery-desc" className="mt-1 text-sm text-slate-500">
          {index + 1} / {images.length}
        </p>
      </div>

      {/* Image Container */}
      <div className="relative rounded-xl bg-white overflow-hidden shadow-lg border border-slate-200">
        <img
          src={src}
          alt=""
          className="w-full max-h-[60vh] object-contain bg-slate-50"
          loading="lazy"
          decoding="async"
        />

        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={onPrev}
              aria-label="이전 이미지"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300 shadow-sm transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={onNext}
              aria-label="다음 이미지"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300 shadow-sm transition-all"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Navigation Hint */}
      {images.length > 1 && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
          <p className="text-sm text-slate-600">
            ← → 키보드 화살표로 이동 가능
          </p>
        </div>
      )}
    </BaseModal>
  );
};

export default ModalGallery;
