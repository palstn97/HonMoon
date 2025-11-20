// CoupleJoinModal.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Heart, X, Key, AlertCircle, CheckCircle } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';
import { acceptInviteCode } from '../../api/coupleService';

interface CoupleJoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void; // 성공 시 콜백
}

const CoupleJoinModal: React.FC<CoupleJoinModalProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess 
}) => {
  const [inviteCode, setInviteCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Zustand store에서 사용자 정보 가져오기
  const { user: currentUser } = useUserStore();

  // 모달이 열릴 때 초기화 및 포커스
  useEffect(() => {
    if (!isOpen) return;
    
    setInviteCode('');
    setError('');
    setIsSuccess(false);
    
    setTimeout(() => inputRef.current?.focus(), 0);

    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  // ESC로 모달 닫기
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // 초대코드 입력 처리
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    setInviteCode(value);
    setError('');
  };

  // 초대코드 제출
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser?.email) {
      setError('사용자 정보를 찾을 수 없습니다. 다시 로그인해주세요.');
      return;
    }

    if (!inviteCode.trim()) {
      setError('초대코드를 입력해주세요.');
      return;
    }

    if (inviteCode.length !== 8) {
      setError('초대코드는 8자리입니다.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await acceptInviteCode(inviteCode.trim(), { email: currentUser.email });
      console.log('커플 연동 성공:', response);
      
      setIsSuccess(true);
      
      // 1.5초 후 모달 닫기 및 성공 콜백
      setTimeout(() => {
        onClose();
        onSuccess?.();
      }, 1500);
      
    } catch (err) {
      console.error('커플 연동 실패:', err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('커플 연동에 실패했습니다. 초대코드를 확인해주세요.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      aria-describedby="join-modal-desc"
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
          {/* Success State */}
          {isSuccess ? (
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">
                커플 연동 성공!
              </h2>
              <p className="text-sm text-slate-500">
                파트너와 성공적으로 연결되었습니다.
              </p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-6 flex flex-col items-center text-center">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                  <Heart className="h-5 w-5" />
                </div>
                <h2 id="join-modal-title" className="text-sm font-semibold text-slate-900">
                  파트너 등록하기
                </h2>
                <p id="join-modal-desc" className="mt-1 text-sm text-slate-500">
                  파트너가 공유한 초대코드를 입력하세요.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-4 flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label 
                    htmlFor="inviteCode"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    초대코드
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      ref={inputRef}
                      id="inviteCode"
                      name="inviteCode"
                      type="text"
                      value={inviteCode}
                      onChange={handleInputChange}
                      maxLength={8}
                      className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-center font-mono text-xl font-semibold tracking-[0.2em] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                      placeholder="초대코드 8자리"
                      disabled={isSubmitting}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    파트너가 생성한 8자리 코드를 입력하세요.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="flex-1 inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !inviteCode.trim()}
                    className="flex-1 inline-flex items-center justify-center rounded-xl bg-pink-600 px-4 py-3 text-sm font-medium text-white hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '등록 중...' : '등록하기'}
                  </button>
                </div>
              </form>

              {/* Info */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-blue-50/60 px-4 py-3 text-xs text-slate-800">
                <p className="mb-1 font-medium">안내사항</p>
                <p className="leading-relaxed">
                  초대코드는 한 번만 사용 가능하며, 잘못된 코드를 입력하면 오류가 발생합니다.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* animations */}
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

export default CoupleJoinModal;