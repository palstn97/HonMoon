// FE/src/pages/Signup.tsx
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import SignupForm from "../components/auth/SignupForm";

// ─── 임시 onboarding store 타입 (실제 구현이 없으므로) ───
const useOnboardingStore = {
  getState: () => ({
    tempId: "",
    selected: {},     // 기존 스토어에 뭔가 담겨있다면 그대로 보존
    region: "",
    budgetRange: "",
    reset: () => {},
  }),
};

// 체크리스트에서 넘어오는 payload 타입
type PrefPayload = {
  theme?: string;                 // 'bright_day' ...
  categories?: string[];          // ['house','studio',...]
  themeLabel?: string;            // '밝은 톤'
  categoriesLabel?: string;       // '신혼집, 스튜디오'
} | null;

export default function Signup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const emailPrefill = params.get("email") ?? "";

  // 1) 라우팅 state + sessionStorage 백업에서 선택값 수신
  const location = useLocation() as { state?: PrefPayload };
  const [pref, setPref] = useState<PrefPayload>(location.state ?? null);

  useEffect(() => {
    if (!location.state) {
      try {
        const saved = sessionStorage.getItem("signup_pref");
        if (saved) setPref(JSON.parse(saved));
      } catch {
        // 파싱 실패 시 무시
      }
    }
  }, [location.state]);

  // 2) 온보딩 API로 보낼 selected 페이로드 구성
  const selectedForApi = useMemo(() => {
    // 기존 스토어 selected와 병합(있다면)
    const baseSelected = useOnboardingStore.getState().selected ?? {};
    const attach: Record<string, any> = { ...baseSelected };

    if (pref?.theme) attach.theme = pref.theme;
    if (pref?.categories) attach.categories = pref.categories;

    return attach;
  }, [pref]);

  return (
    <main className="min-h-screen bg-white pt-24 md:pt-28"> 
    <section className="mx-auto max-w-md p-6">
      <h1 className="mb-2 text-2xl font-bold">혼문에 가입하세요</h1>
      <p className="mb-6 text-gray-500">
        이메일로 빠르게 시작하고, 맞춤 계획과 업체 추천을 받아보세요.
      </p>

      {/* 선택 요약 (있을 때만 표시) */}
      {pref && (pref.themeLabel || pref.categoriesLabel) && (
        <div className="mb-6 rounded-xl border border-amber-900/10 bg-amber-50/50 p-4 text-sm text-amber-900/90">
          {pref.themeLabel && (
            <p className="mb-1">
              <span className="font-semibold text-amber-900">선호 테마:</span>{" "}
              {pref.themeLabel}
            </p>
          )}
          {pref.categoriesLabel && (
            <p className="mb-0">
              <span className="font-semibold text-amber-900">선택한 카테고리:</span>{" "}
              {pref.categoriesLabel}
            </p>
          )}
        </div>
      )}

      <SignupForm
        defaultEmail={emailPrefill}
        onSuccess={async (userData) => {
          if (!userData) {
            console.error("회원가입 데이터가 없습니다.");
            return;
          }

          const userId = (userData as any).userId || (userData as any).id;
          const token = (userData as any).token;

          if (!token) {
            console.error("토큰이 없습니다.");
            return;
          }

          // 1) 토큰 저장
          localStorage.setItem("token", String(token));

          // 2) 온보딩 임시 데이터 + 체크리스트 선택값 attach & 초기 체크리스트 생성
          try {
            const { tempId, region, budgetRange, reset } =
              useOnboardingStore.getState();

            // (선택) 온보딩 tempId -> 사용자 계정에 연결
            await fetch("/api/v1/onboarding/attach", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ tempId, userId }),
            });

            // 사용자 초기 체크리스트/환경 생성: 선택값 포함
            await fetch("/api/v1/user/checklists/init", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                userId,
                selected: selectedForApi,  // ✅ 테마/카테고리 포함
                region,
                budgetRange,
              }),
            });

            // 온보딩 임시 데이터 초기화
            reset();
          } catch (error) {
            console.error("온보딩 데이터 처리 중 오류:", error);
          }

          // 3) 다음 화면으로 이동
          navigate("/home", { replace: true });
        }}
      />
    </section>
  </main>
  );
}
