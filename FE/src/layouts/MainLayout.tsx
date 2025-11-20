
import { useEffect, useState } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { useUserStore } from '../store/useUserStore';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';
import AnimatedModal from '../components/common/AnimatedModal';
import {
  saveChecklistData,
  clearChecklistData,
} from '../utils/checklistStorage';

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ isLoggedIn과 user 상태 가져오기
  // const { login, logout, isLoggedIn, user, theme, setTheme, error, clearError } = useUserStore();
  const login = useUserStore((s) => s.login);
  const logout = useUserStore((s) => s.logout);
  const isLoggedIn = useUserStore((s) => s.isLoggedIn);
  const user = useUserStore((s) => s.user);
  const theme = useUserStore((s) => s.theme);
  const setTheme = useUserStore((s) => s.setTheme);
  const error = useUserStore((s) => s.error);
  const clearError = useUserStore((s) => s.clearError);

  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [showChecklistCard, setShowChecklistCard] = useState(false);

  const isLandingPage = location.pathname === '/';
  const isChecklistPage = location.pathname === '/checklist';
  const hideLayout = isLandingPage || isChecklistPage;

  // 에러 자동 클리어
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => clearError(), 3000);
    return () => clearTimeout(t);
  }, [error, clearError]);

  const handleLogin = async (
    email: string,
    password: string,
  ): Promise<{ ok: boolean; message?: string }> => {
    console.log('MainLayout: 로그인 시작');
    try {
      const ok = await login(email, password); // useUserStore.login → Promise<boolean>
      console.log('MainLayout: 로그인 결과:', ok);

      if (ok) {
        console.log('MainLayout: 로그인 성공 - 모달 닫기');
        setShowLoginForm(false);

        // 🔸 라우팅은 한 곳에서만!
        // LoginForm.tsx가 성공 시 navigate('/home')를 이미 한다면 아래 두 줄은 지우세요.
        setTimeout(() => {
          console.log('MainLayout: /home으로 이동');
          navigate('/home');
        }, 100);

        return { ok: true };
      }

      // 실패 메시지는 store의 error를 우선 사용
      return { ok: false, message: error ?? '로그인에 실패했습니다.' };
    } catch (e) {
      const message = e instanceof Error ? e.message : '로그인에 실패했습니다.';
      return { ok: false, message };
    }
  };

  // ✅ 로그아웃 핸들러 추가
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSignupClick = () => setShowChecklistCard(true);

  // 체크리스트 완료 → TTL 저장(15분) 후 회원가입 모달
  const handleChecklistComplete = (selectedItems: string[]) => {
    const cats = selectedItems
      .map((s) => Number(s))
      .filter((n) => Number.isFinite(n));
    saveChecklistData(cats);
    setShowChecklistCard(false);
    setShowSignupForm(true);
  };

  // 회원가입 성공 → TTL 이관 후 삭제
  const handleSignupSuccess = () => {
    clearChecklistData();
    setShowSignupForm(false);
  };

  // Header 테마 변환용
  const headerTheme =
    theme === 'bright_day'
      ? 'bright'
      : theme === 'dark_night'
      ? 'dark'
      : 'outdoor';

  return (
    <div className="min-h-screen flex flex-col">
      {!hideLayout && (
        <Header
          // ✅ 로그인 상태와 사용자 정보 전달
          isLoggedIn={isLoggedIn}
          userName={user?.name}
          currentTheme={headerTheme}
          onChangeTheme={(t) =>
            setTheme(
              t === 'bright'
                ? 'bright_day'
                : t === 'dark'
                ? 'dark_night'
                : 'outdoor_wedding',
            )
          }
          onLoginClick={() => {
            clearError();
            setShowLoginForm(true);
          }}
          onSignupClick={handleSignupClick}
          // ✅ 로그아웃 핸들러 전달
          onLogout={handleLogout}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 relative">
        <div className={!hideLayout ? 'pt-24' : ''}>
          <Outlet />
        </div>
      </main>

      {!hideLayout && <Footer />}

      {/* 로그인 에러 표시 */}
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm">{error}</span>
            <button
              onClick={clearError}
              className="ml-4 text-red-700 hover:text-red-900"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* 로그인 모달 */}
      {showLoginForm && (
        <AnimatedModal
          open={showLoginForm}
          onClose={() => setShowLoginForm(false)}
          size="md"
        >
          <LoginForm
            isOpen={true}
            onClose={() => setShowLoginForm(false)}
            onLogin={handleLogin}
          />
        </AnimatedModal>
      )}

      {/* 체크리스트 카드 → 회원가입 모달 */}
      {showChecklistCard && (
        <WeddingChecklistCard
          onComplete={handleChecklistComplete}
          onClose={() => setShowChecklistCard(false)}
        />
      )}

      {/* 회원가입 모달 */}
      {showSignupForm && (
        <div className="modal-overlay">
          <div className="modal-content w-full max-w-md">
            <SignupForm
              onSuccess={() => {
                handleSignupSuccess();
              }}
              onLoginClick={() => {
                setShowSignupForm(false);
                setShowLoginForm(true);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
