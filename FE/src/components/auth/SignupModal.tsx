// components/auth/SignupModal.tsx
import { SignupForm } from "./SignupForm";

type SignupModalProps = {
  isOpen: boolean;
  onClose: () => void;
  prefill?: Partial<{
    email: string;
    name: string;
    phone: string;
    region: string;
    budgetRange: string;
    preferredStyle: string;
  }>;
  onSuccess: (userData: unknown) => void;
  onLoginClick?: () => void;
};

export default function SignupModal({
  isOpen,
  onClose,
  prefill,
  onSuccess,
  onLoginClick,
}: SignupModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 grid place-items-center"
    >
      {/* dim */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden
      />
      {/* panel */}
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4">
          <h2 className="text-xl font-bold">회원가입</h2>
          <p className="text-sm text-gray-500">계정을 만들어 준비를 시작해요.</p>
        </div>

        <SignupForm
          defaultEmail={prefill?.email ?? ""}
          defaultName={prefill?.name ?? ""}
          defaultPhone={prefill?.phone ?? ""}
          // 필요 시 extra 필드들을 폼에 숨겨서 같이 전송
          extraPayload={{
            region: prefill?.region,
            budgetRange: prefill?.budgetRange,
            preferredStyle: prefill?.preferredStyle,
          }}
          onSuccess={onSuccess}
          onLoginClick={onLoginClick}
        />

        <button
          onClick={onClose}
          className="mt-4 h-10 w-full rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50"
        >
          취소
        </button>
      </div>
    </div>
  );
}