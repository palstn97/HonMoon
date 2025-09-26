// components/modal/ModalGallery.tsx
import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Image } from 'lucide-react';
import BaseModal from '../common/BaseModal';
import clsx from 'clsx';

type ModalGalleryProps = {
  open: boolean;
  images: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  panelClassName?: string;
  title?: React.ReactNode;
};

const ModalGallery: React.FC<ModalGalleryProps> = ({
  open,
  title,
  images,
  index,
  onClose,
  onPrev,
  onNext,
  panelClassName,
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Arrow key navigation
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onPrev, onNext]);

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      onPrev();
      setIsTransitioning(false);
    }, 150);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      onNext();
      setIsTransitioning(false);
    }, 150);
  };

  return (
    <BaseModal
      isOpen={open}
      onClose={onClose}
      size="lg"
      titleId="gallery-title"
      descId="gallery-desc"
      className={clsx('max-w-4xl', panelClassName)}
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
        <div className="relative w-full h-[60vh] overflow-hidden">
          {/* Image Slider */}
          <div
            className="flex transition-transform duration-300 ease-in-out h-full"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {images.map((src, i) => (
              <div
                key={i}
                className="w-full h-full flex-shrink-0 flex items-center justify-center bg-slate-50"
              >
                <img
                  src={src}
                  alt=""
                  className="max-w-full max-h-full object-contain"
                  loading={Math.abs(i - index) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
            ))}
          </div>

          {/* Navigation Buttons - 여기로 이동! */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="이전 이미지"
                disabled={isTransitioning}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300 shadow-sm transition-all disabled:opacity-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="다음 이미지"
                disabled={isTransitioning}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300 shadow-sm transition-all disabled:opacity-50"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </BaseModal>
  );
};

export default ModalGallery;
