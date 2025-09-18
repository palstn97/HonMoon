// FE/src/pages/Signup.tsx
import { useNavigate, useSearchParams } from "react-router-dom";
import { SignupForm } from "../components/auth/SignupForm";
// import { useOnboardingStore } from "../store/onboarding.store"; // 실제 경로로 수정 필요

// 임시 onboarding store 타입 (실제 구현이 없으므로)
const useOnboardingStore = {
  getState: () => ({
    tempId: '',
    selected: {},
    region: '',
    budgetRange: '',
    reset: () => {}
  })
};

export default function Signup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const emailPrefill = params.get("email") ?? "";

  return (
    <section className="mx-auto max-w-md p-6">
      <h1 className="mb-2 text-2xl font-bold">혼문에 가입하세요</h1>
      <p className="mb-6 text-gray-500">이메일로 빠르게 시작하고, 맞춤 계획과 업체 추천을 받아보세요.</p>

      <SignupForm
        defaultEmail={emailPrefill}
        onSuccess={async (userData) => {
          // userData가 undefined가 아님을 확인
          if (!userData) {
            console.error('회원가입 데이터가 없습니다.');
            return;
          }

          // userData에서 필요한 속성들을 안전하게 추출
          const userId = userData.userId || userData.id;
          const token = userData.token;
          
          // token이 존재하는지 확인
          if (!token) {
            console.error('토큰이 없습니다.');
            return;
          }

          // 1) 토큰 저장
          localStorage.setItem("token", String(token));

          // 2) (선택) 온보딩 임시 데이터 attach
          try {
            const { tempId, selected, region, budgetRange, reset } = useOnboardingStore.getState();
            
            await fetch("/api/v1/onboarding/attach", { 
              method: "POST", 
              headers: {
                "Content-Type": "application/json", 
                "Authorization": `Bearer ${token}`
              }, 
              body: JSON.stringify({ tempId, userId })
            });
            
            await fetch("/api/v1/user/checklists/init", { 
              method: "POST",
              headers: {
                "Content-Type": "application/json", 
                "Authorization": `Bearer ${token}`
              },
              body: JSON.stringify({ userId, selected, region, budgetRange })
            });
            
            reset();
          } catch (error) {
            console.error('온보딩 데이터 처리 중 오류:', error);
          }

          // 3) 다음 화면으로 이동
          navigate("/home", { replace: true });
        }}
      />
    </section>
  );
}