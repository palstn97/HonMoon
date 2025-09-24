import { X } from 'lucide-react';
import clsx from 'clsx';
import AnimatedModal from '../common/AnimatedModal';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  themeLabel?: string;
  categoriesLabel?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

export default function SignupPromptModal({
  open,
  onClose,
  onConfirm,
  themeLabel,
  categoriesLabel,
  size = 'md',
}: Props) {
  return (
    <AnimatedModal open={open} onClose={onClose} size={size}>
      <div className="overflow-hidden">
        <div className="flex items-center justify-between px-8 py-6 border-b border-amber-100">
          <h3 className="text-xl text-amber-900 font-semibold [font-family:Georgia,serif] tracking-wide">
            선택한 정보로 회원가입하시겠어요?
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-amber-50 transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label="닫기"
          >
            <X className="w-5 h-5 text-amber-700" />
          </button>
        </div>

        <div className="px-8 py-6 text-sm text-amber-900/80 space-y-4 [font-family:Georgia,serif]">
          {themeLabel && (
            <div className="animate-fade-in">
              <p className="flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="font-semibold text-amber-900 text-base">
                  선택한 테마:
                </span>
                <span className="text-amber-700 bg-amber-50 px-3 py-1 rounded-full text-sm">
                  {themeLabel}
                </span>
              </p>
            </div>
          )}
          {categoriesLabel && (
            <div className="animate-fade-in animation-delay-100">
              <p className="flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="font-semibold text-amber-900 text-base">
                  준비 카테고리:
                </span>
                <span className="text-amber-700 bg-amber-50 px-3 py-1 rounded-full text-sm">
                  {categoriesLabel}
                </span>
              </p>
            </div>
          )}
          <div className="animate-fade-in animation-delay-200">
            <p className="text-sm text-amber-900/70 bg-amber-25 p-4 rounded-lg border border-amber-100">
              계속하면 선택한 내용이 회원가입 페이지로 함께 전달됩니다.
            </p>
          </div>
        </div>

        <div className="px-8 py-6 flex flex-col sm:flex-row justify-end gap-3 bg-gradient-to-r from-amber-25 to-amber-50/30 border-t border-amber-100">
          <button
            onClick={onClose}
            className={clsx(
              'px-6 py-3 rounded-lg border border-amber-300 text-amber-900 hover:bg-white',
              'transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:shadow-md',
              '[font-family:Georgia,serif] font-medium tracking-wide',
            )}
          >
            수정할래요
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 text-white hover:from-amber-700 hover:to-amber-800 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg [font-family:Georgia,serif] font-medium tracking-wide"
          >
            확인하고 가입하기
          </button>
        </div>
      </div>
    </AnimatedModal>
  );
}
