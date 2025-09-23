import { X } from 'lucide-react';
import clsx from 'clsx';
import AnimatedModal from '../common/AnimatedModal';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  themeLabel?: string;
  categoriesLabel?: string;
};

export default function SignupPromptModal({
  open, onClose, onConfirm, themeLabel, categoriesLabel
}: Props) {
  if (!open) return null;

  return (
    <AnimatedModal open={open} onClose={onClose} size="md">
      <div className="bg-white rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <h3 className="text-amber-900 font-semibold">이 정보로 회원가입하시겠어요?</h3>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100" aria-label="닫기">
            <X className="w-5 h-5 text-amber-900" />
          </button>
        </div>

        <div className="px-5 pb-4 text-sm text-amber-900/80 space-y-2">
          {themeLabel && <p><span className="font-semibold text-amber-900">선택한 테마:</span> {themeLabel}</p>}
          {categoriesLabel && <p><span className="font-semibold text-amber-900">준비 카테고리:</span> {categoriesLabel}</p>}
          <p className="text-[12px] text-amber-900/60">계속하면 선택한 내용이 회원가입 페이지로 함께 전달됩니다.</p>
        </div>

        <div className="px-5 py-4 flex justify-end gap-2 bg-amber-50/40">
          <button
            onClick={onClose}
            className={clsx('px-4 py-2 rounded-lg border border-amber-900/20 text-amber-900 hover:bg-white')}
          >
            수정할래요
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-amber-600 text-white hover:bg-amber-700"
          >
            확인하고 가입하기
          </button>
        </div>
      </div>
    </AnimatedModal>
  );
}
