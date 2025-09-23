// CoupleInviteModal.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Link as LinkIcon, Copy, Check, X, RefreshCw } from 'lucide-react';
import { generateInviteCode } from '../../utils/generateInviteCode';

interface CoupleInviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CoupleInviteModal: React.FC<CoupleInviteModalProps> = ({ isOpen, onClose }) => {
  const [inviteCode, setInviteCode] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const copyBtnRef = useRef<HTMLButtonElement>(null);

  // open → generate + focus + lock scroll
  useEffect(() => {
    if (!isOpen) return;
    setInviteCode(generateInviteCode());
    setIsCopied(false);
    setTimeout(() => copyBtnRef.current?.focus(), 0);

    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  // ESC close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const regenerate = () => {
    setInviteCode(generateInviteCode());
    setIsCopied(false);
    setTimeout(() => copyBtnRef.current?.focus(), 0);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(inviteCode);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = inviteCode;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 1200);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-modal-title"
      aria-describedby="invite-modal-desc"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative mx-4 w-full max-w-md rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-xl animate-pop">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="모달 닫기"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="px-6 py-7">
          {/* Header */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white">
              <LinkIcon className="h-5 w-5" />
            </div>
            <h2 id="invite-modal-title" className="text-lg font-semibold text-slate-900">
              파트너 초대
            </h2>
            <p id="invite-modal-desc" className="mt-1 text-sm text-slate-500">
              아래 코드를 파트너에게 전달하세요.
            </p>
          </div>

          {/* Code */}
          <label className="mb-2 block text-xs font-medium text-slate-700">초대 코드</label>
          <div className="relative mb-5">
            <div className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center">
              <div className="font-mono text-2xl md:text-3xl font-semibold tracking-[0.18em] text-slate-900 break-all">
                {inviteCode}
              </div>
            </div>
            <button
              ref={copyBtnRef}
              onClick={copyToClipboard}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
              aria-label="코드 복사"
            >
              {isCopied ? <Check className="h-4 w-4 text-rose-500" /> : <Copy className="h-4 w-4" />}
              {isCopied ? '복사됨' : '복사'}
            </button>
          </div>

          {/* Actions */}
          <div className="mb-6 flex gap-3">
            <button
              onClick={regenerate}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              <RefreshCw className="h-4 w-4" />
              코드 재생성
            </button>
            <button
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-black focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              닫기
            </button>
          </div>

          {/* Tip */}
          <div className="rounded-xl border border-slate-200 bg-rose-50/60 px-4 py-3 text-[13px] text-slate-800">
            <p className="mb-1 font-medium">안내</p>
            <p className="leading-relaxed">
              상대가 이 코드를 입력하면 연동됩니다. 코드는 한 번만 사용할 수 있어요.
            </p>
          </div>
        </div>
      </div>

      {/* animations (필요하면 전역 CSS로 이동 가능) */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes pop { from { transform: translateY(6px) scale(.98); opacity: 0 }
                         to   { transform: translateY(0)   scale(1);   opacity: 1 } }
        .animate-fade-in { animation: fadeIn .2s ease-out; }
        .animate-pop     { animation: pop .22s ease-out; }
      `}</style>
    </div>
  );
};

export default CoupleInviteModal;
