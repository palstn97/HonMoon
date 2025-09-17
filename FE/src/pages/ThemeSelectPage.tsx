// pages/ThemeSelectPage.tsx (또는 온보딩 마지막 스텝 페이지)
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignupModal from "../components/auth/SignupModal";

export default function ThemeSelectPage() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // 사용자가 선택한 값들
  const [selected] = useState({
    region: "",
    budgetRange: "",
    style: "",
    // ...그 외 선택 항목
  });

  // 폼 유효성 체크 (예시)
  const isReady = selected.region && selected.budgetRange;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      {/* ... 카드 선택 UI들 ... setSelected로 값 업데이트 ... */}

      <button
        disabled={!isReady}
        onClick={() => setOpen(true)}
        className="mt-8 h-12 w-full rounded-xl bg-[#6D4AFF] text-white font-semibold disabled:opacity-50"
      >
        이 정보로 결혼준비 하기
      </button>

      <SignupModal
        isOpen={open}
        onClose={() => setOpen(false)}
        // 모달 내 폼에 전달할 프리필(있으면)
        prefill={{
          email: "",                 // URL에서 가져왔으면 넣기
          name: "",                  // 선택 항목으로 채울 수도 있음
          phone: "",
          region: selected.region,
          budgetRange: selected.budgetRange,
          preferredStyle: selected.style,
        }}
        // 가입 성공 후 후처리
        onSuccess={(userData) => {
          console.log("회원가입 성공:", userData);
          setOpen(false);
          navigate("/", { replace: true });
        }}
      />
    </div>
  );
}
