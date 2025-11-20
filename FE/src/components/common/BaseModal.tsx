import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId?: string;
  descId?: string;
  size?: 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export function BaseModal({
  isOpen,
  onClose,
  titleId = 'modal-title',
  descId = 'modal-desc',
  size = 'md',
  children,
  className = '',
}: BaseModalProps) {
  // Lock scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // ESC key to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={`relative mx-4 w-full ${
          size === 'lg' ? 'max-w-lg' : 'max-w-md'
        } rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-xl animate-pop ${className}`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Close modal"
        >
          <X className="h-5 w-5 " />
        </button>

        {/* Content */}
        <div className="px-6 py-7">{children}</div>
      </div>

      {/* Global animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pop {
          from { transform: translateY(6px) scale(.98); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fadeIn .2s ease-out; }
        .animate-pop { animation: pop .22s ease-out; }
      `}</style>
    </div>
  );
}

export default BaseModal;
