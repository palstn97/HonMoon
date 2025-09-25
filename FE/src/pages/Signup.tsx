// src/pages/Signup.tsx
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import SignupForm from '../components/auth/SignupForm';
import LoginForm from '../components/auth/LoginForm';
import { useUserStore } from '../store/useUserStore';

// 선택/체크리스트 데이터를 위한 타입
type PrefPayload = {
  theme?: string;
  categories?: string[];
  themeLabel?: string;
  categoriesLabel?: string;
  checklist?: {
    weddingDate?: string;
    budget?: string;
    guestCount?: string;
    venue?: string;
    style?: string;
    priorities?: string[];
  };
} | null;

// TODO: 실제 온보딩 스토어로 교체 (지금은 임시 스텁)
const useOnboardingStore = {
  getState: () => ({
    tempId: '',
    selected: {} as Record<string, unknown>,
    region: '',
    budgetRange: '',
    reset: () => {},
  }),
};

export default function Signup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const emailPrefill = params.get('email') ?? '';
  const [openLogin, setOpenLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState(''); // 회원가입 직후 이메일 프리필

  const loginUser = useUserStore((state) => state.login);

  // 체크리스트나 이전 단계에서 넘어온 선택값
  const location = useLocation();
  const [pref, setPref] = useState<PrefPayload>(
    (location.state as PrefPayload) ?? null,
  );
  // 체크리스트 모달 열림
  const [, setOpenChecklist] = useState(false);

  // state 없으면 sessionStorage에서 복구
  useEffect(() => {
    if (!location.state) {
      try {
        const saved = sessionStorage.getItem('signup_pref');
        if (saved) setPref(JSON.parse(saved));
      } catch {
        /* ignore */
      }
    }
  }, [location.state]);

  // 가입 후 API로 보낼 선택 페이로드 구성
  const _selectedForApi = useMemo(() => {
    const baseSelected = useOnboardingStore.getState().selected ?? {};
    const attach: Record<string, unknown> = { ...baseSelected };
    if (pref?.theme) attach.theme = pref.theme;
    if (pref?.categories) attach.categories = pref.categories;
    if (pref?.checklist) {
      attach.onboarding = { ...(attach.onboarding ?? {}), ...pref.checklist };
    }
    return attach;
  }, [pref]);
  void _selectedForApi;

  
  return (
    <main className="relative min-h-screen pt-24">
      <div
        className="absolute inset-0 -z-10 bg-no-repeat bg-cover
             bg-[20%_62%] md:bg-[18%_66%] xl:bg-[15%_70%]"
        style={{ backgroundImage: "url('/coupleImg/couple_img_3.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 -z-10 w-[min(52vw,720px)]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-black/25 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[520px] -z-10"
      />

      {/* 로고 (중앙 상단) */}
      <div className="absolute top-16 left-1/2 transform -translate-x-1/2 z-10">
        <button
          onClick={() => navigate('/')}
          className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg"
          aria-label="혼문 홈으로 이동"
        >
          <img
            src="/logo_2.png"
            alt="혼문 로고"
            draggable={false}
            className="h-20 md:h-24 lg:h-28 w-auto pointer-events-none"
            style={{
              filter:
                'brightness(1.2) contrast(1.3) drop-shadow(2px 2px 8px rgba(0,0,0,0.7))',
            }}
          />
        </button>
      </div>

      {/* 콘텐츠 */}
      <section className="mx-auto max-w-8xl px-4 md:px-6 pt-24 pb-12 pl-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* 좌측 카피 영역 */}
          <div className="text-white max-w-xl">
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
              Sign Up for Free
            </h1>
            <p className="mt-3 text-white/80">
              몇 가지 질문과 회원가입만으로
              <br />
              예산·규모·스타일에 맞춘 추천과 체크리스트를 시작해요.
            </p>
          </div>

          {/* 우측: 회원가입 폼 카드 */}
          <div className="justify-self-end w-full max-w-lg">
            <div
              className="rounded-2xl border border-white/40 shadow-2xl
                         bg-white/80 backdrop-blur-md"
            >
              {/* 선택 요약 (있을 때만) */}
              {pref &&
                (pref.themeLabel || pref.categoriesLabel || pref.checklist) && (
                  <div className="px-6 pt-6">
                    <div className="rounded-xl border border-amber-900/10 bg-amber-50/60 p-4 text-sm text-amber-900/90 space-y-1">
                      {pref.themeLabel && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            선호 테마:
                          </span>{' '}
                          {pref.themeLabel}
                        </p>
                      )}
                      {pref.categoriesLabel && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            선택 카테고리:
                          </span>{' '}
                          {pref.categoriesLabel}
                        </p>
                      )}
                      {/* 기타 체크리스트 값들 */}
                      {pref.checklist?.weddingDate && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            예상 날짜:
                          </span>{' '}
                          {pref.checklist.weddingDate}
                        </p>
                      )}
                      {pref.checklist?.budget && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            예산:
                          </span>{' '}
                          {pref.checklist.budget}
                        </p>
                      )}
                      {pref.checklist?.guestCount && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            하객 수:
                          </span>{' '}
                          {pref.checklist.guestCount}
                        </p>
                      )}
                      {pref.checklist?.venue && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            선호 장소:
                          </span>{' '}
                          {pref.checklist.venue}
                        </p>
                      )}
                      {pref.checklist?.style && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            스타일:
                          </span>{' '}
                          {pref.checklist.style}
                        </p>
                      )}
                      {!!pref.checklist?.priorities?.length && (
                        <p>
                          <span className="font-semibold text-amber-900">
                            중요 요소:
                          </span>{' '}
                          {pref.checklist.priorities.join(', ')}
                        </p>
                      )}
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setOpenChecklist(true)}
                          className="text-xs underline text-amber-800 hover:text-amber-900"
                        >
                          선택 다시 설정하기
                        </button>
                      </div>
                    </div>
                  </div>
                )}

              {/* 실제 가입 폼 */}
              <div className="p-6 md:p-8">
                <SignupForm
                  defaultEmail={emailPrefill}
                  onLoginClick={() => setOpenLogin(true)}
                  onSuccess={(userData) => {
                    if (
                      userData &&
                      typeof userData === 'object' &&
                      'email' in userData
                    ) {
                      const { email } = userData as { email?: string };
                      setLoginEmail(email ?? emailPrefill);
                    } else {
                      setLoginEmail(emailPrefill);
                    }
                    setOpenLogin(true);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 로그인 모달 */}
      <LoginForm
        isOpen={openLogin}
        onClose={() => setOpenLogin(false)}
        initialEmail={loginEmail}
        onLogin={async (email, password) => {
          try {
            // useUserStore의 login 함수 사용 (API 호출 + 상태 업데이트 자동 처리)
            const success = await loginUser(email, password);

            if (!success) {
              return { ok: false, message: '로그인에 실패했습니다.' };
            }

            setOpenLogin(false);
            
            // Zustand persist 저장 완료 대기 후 이동
            setTimeout(() => {
              navigate('/home', { replace: true });
            }, 100);
            
            return { ok: true };
          } catch (e: unknown) {
            const message = e instanceof Error ? e.message : '로그인 실패';
            return { ok: false, message };
          }
        }}
      />
    </main>
  );
}