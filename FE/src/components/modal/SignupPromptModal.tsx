import { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import BaseModal from '../common/BaseModal';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  themeLabel?: string;
  categoriesLabel?: string;
  panelClassName?: string; // (옵션) 모달 패널 여백/인셋 커스터마이즈
  
};

export default function SignupPromptModal({
  open,
  onClose,
  onConfirm,
  themeLabel,
  categoriesLabel,
  panelClassName,
}: Props) {
  // 내부 진입 애니메이션 상태
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    if (open) {
      // mount 직후 한프레임 뒤에 enter 클래스 켜기
      const t = setTimeout(() => setEntered(true), 20);
      return () => clearTimeout(t);
    }
    setEntered(false);
  }, [open]);

  return (
    <BaseModal
      isOpen={open}
      onClose={onClose}
      titleId="signup-prompt-title"
      descId="signup-prompt-desc"
      className={clsx('max-w-lg', panelClassName)}
    >
      {/* 패널 자체 애니메이션 */}
      <div
        className={clsx(
          'transform transition-all duration-300 ease-out',
          entered
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-2 scale-[0.98]',
        )}
      >
        {/* Header — LoginForm 톤과 동일(slate) */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-6 flex items-center justify-center">
            <img
              src="/logo_2.png"
              alt="혼문 로고"
              className="h-12 w-auto"
              draggable={false}
            />
          </div>
          <h2
            id="signup-prompt-title"
            className="text-lg font-semibold text-slate-900"
          >
            선택한 정보로 회원가입할까요?
          </h2>
          <p id="signup-prompt-desc" className="mt-1 text-sm text-slate-500">
            다음 단계에서 계정을 만들면 선택 내용을 함께 저장합니다.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {themeLabel && (
            <div
              className={clsx(
                'rounded-xl border',
                'border-slate-200 bg-white px-4 py-3',
              )}
            >
              <p className="text-sm text-slate-600">
                <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-slate-900" />
                  선택한 테마
                </span>
                <span className="ml-2 rounded-full bg-slate-50 px-3 py-1 text-slate-700">
                  {themeLabel}
                </span>
              </p>
            </div>
          )}

          {categoriesLabel && (
            <div
              className={clsx(
                'rounded-xl border',
                'border-slate-200 bg-white px-4 py-3',
              )}
            >
              <p className="text-sm text-slate-600">
                <span className="inline-flex items-center gap-2 font-medium text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-slate-900" />
                  준비 카테고리
                </span>
                <span className="ml-2 rounded-full bg-slate-50 px-3 py-1 text-slate-700">
                  {categoriesLabel}
                </span>
              </p>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-sm text-slate-700">
              계속하면 선택한 내용이 회원가입 페이지로 함께 전달됩니다.
            </p>
          </div>
        </div>

        {/* Footer — LoginForm 버튼 톤과 동일 */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className={clsx(
              'px-5 py-3 rounded-xl border border-slate-300 text-slate-900 bg-white',
              'transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]',
              'hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-300',
              'hover:cursor-pointer',
            )}
          >
            수정할래요
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={clsx(
              'px-5 py-3 rounded-xl bg-slate-900 text-white ',
              'transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]',
              'hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-300',
              'hover:cursor-pointer',
            )}
          >
            확인하고 가입하기
          </button>
        </div>
      </div>

      {/* 닫기 버튼(우상단) — BaseModal에 없다면 아래처럼 추가 가능 */}
      <button
        onClick={onClose}
        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center
                   rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100
                   focus:outline-none focus:ring-2 focus:ring-slate-300"
        aria-label="닫기"
      >
        <X className="h-5 w-5" />
      </button>
    </BaseModal>
  );
}
