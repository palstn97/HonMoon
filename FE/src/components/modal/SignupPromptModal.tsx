import React from 'react';
import { X } from 'lucide-react';
import clsx from 'clsx';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  themeLabel?: string;
  categoriesLabel?: string;
};

const SignupPromptModal: React.FC<Props> = ({
  open, onClose, onConfirm, themeLabel, categoriesLabel
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 mx-auto mt-24 w-[90%] max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl border border-amber-900/10 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <h3 className="text-amber-900 font-semibold">이 정보로 회원가입하시겠어요?</h3>
            <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
              <X className="w-5 h-5 text-amber-900" />
            </button>
          </div>

          <div className="px-5 pb-4 text-sm text-amber-900/80 space-y-2">
            {themeLabel && (
              <p><span className="font-semibold text-amber-900">선택한 테마:</span> {themeLabel}</p>
            )}
            {categoriesLabel && (
              <p><span className="font-semibold text-amber-900">준비 카테고리:</span> {categoriesLabel}</p>
            )}
            <p className="text-[12px] text-amber-900/60">계속하면 선택한 내용이 회원가입 페이지로 함께 전달됩니다.</p>
          </div>

          <div className="px-5 py-4 flex justify-end gap-2 bg-amber-50/40">
            <button
              onClick={onClose}
              className={clsx(
                'px-4 py-2 rounded-lg border border-amber-900/20 text-amber-900 hover:bg-white'
              )}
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
      </div>
    </div>
  );
};

export default SignupPromptModal;
