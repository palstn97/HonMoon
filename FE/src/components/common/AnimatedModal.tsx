import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  dismissible?: boolean; // 배경 클릭/ESC로 닫기 (기본 true)
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

const SIZE: Record<NonNullable<Props['size']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
};

export default function AnimatedModal({
  open,
  onClose,
  children,
  dismissible = true,
  size = 'md',
}: Props) {
  const [mounted, setMounted] = useState(open);
  const [, setClosing] = useState(false);
  const [show, setShow] = useState(open);
  const contentRef = useRef<HTMLDivElement>(null);

  // mount / unmount with exit animation
  useEffect(() => {
    if (open) {
      setMounted(true);
      setClosing(false);
      // 스크롤 잠금
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      // 약간의 딜레이 후에 show=true로 변경 (transition 적용 위해)
      const raf = requestAnimationFrame(() => setShow(true));
      return () => {
        cancelAnimationFrame(raf);
        document.body.style.overflow = prev;
      };
    } else if (mounted) {
      setShow(false);
      setClosing(true);
      const t = setTimeout(() => {
        setMounted(false);
        setClosing(false);
      }, 200);
      return () => clearTimeout(t);
    }
  }, [open, mounted]);

  // ESC to close
  useEffect(() => {
    if (!mounted || !dismissible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, dismissible, onClose]);

  if (!mounted) return null;

  const onBackdrop = (e: React.MouseEvent) => {
    if (!dismissible) return;
    if (contentRef.current && !contentRef.current.contains(e.target as Node))
      onClose();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
      onMouseDown={onBackdrop}
    >
      {/* backdrop fade */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200
        ${show ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* content: slide-up + scale */}
      <div
        ref={contentRef}
        className={`relative w-full ${
          SIZE[size]
        } rounded-2xl bg-white shadow-2xl
        transition-[opacity,transform] duration-200
        ${
          show
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-[0.98]'
        }`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
