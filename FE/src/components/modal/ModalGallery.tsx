// components/modal/ModalGallery.tsx
import React, { useEffect, useState } from 'react';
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
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (open) setIsClosing(false);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onPrev, onNext]);

  const HANDLE_ANIM_MS = 200; // index.css의 --modal-duration과 맞추기
  const handleClose = () => {
    setIsClosing(true); // show 클래스를 제거 → fade-out 시작
    setTimeout(() => {
      onClose(); // 언마운트
    }, HANDLE_ANIM_MS);
  };

  // 닫힘 애니메이션 중엔 DOM 유지, 평상시엔 언마운트
  if (!open && !isClosing) return null;

  const src = images[index];

  // === 여기서 vanilla 스타일을 토글한다 ===
  // open && !isClosing 상태일 때 .show를 붙여서 visibility/opacity 전환
  const rootOpenClass = open && !isClosing ? 'show' : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || '이미지 미리보기'}
      className={`modal-root ${rootOpenClass}`}
      style={{ zIndex: 70 }}
    >
      {/* Backdrop */}
      <div
        className="modal-backdrop"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="modal-card w-full max-w-4xl mx-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white/90 text-lg font-semibold">{title}</h3>
          <button
            aria-label="닫기"
            onClick={handleClose}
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
