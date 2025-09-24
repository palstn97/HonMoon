// // src/layouts/MainLayout.tsx
// import { useEffect, useState } from 'react';
// import { useLocation, Outlet } from 'react-router-dom';
// import Header from '../components/common/Header';
// import Footer from '../components/common/Footer';
// import { useAuth } from '../contexts/AuthContext';
// import LoginForm from '../components/auth/LoginForm';
// import SignupForm from '../components/auth/SignupForm';
// import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';
// import AnimatedModal from '../components/common/AnimatedModal';
// export default function MainLayout() {
//   const location = useLocation();
//   const { isLoggedIn, user, login, logout } = useAuth();
//   const [theme, setTheme] = useState<'bright' | 'dark' | 'outdoor'>('bright');
//   const [showLoginForm, setShowLoginForm] = useState(false);
//   const [showSignupForm, setShowSignupForm] = useState(false);
//   const [showChecklistCard, setShowChecklistCard] = useState(false);

//   // 특정 경로(Landing, Checklist)에서 Header/Footer 숨김
//   const isLandingPage = location.pathname === '/';
//   const isChecklistPage = location.pathname === '/checklist';
//   const hideLayout = isLandingPage || isChecklistPage;

//   // Footer를 맨 아래 도달했을 때만 노출
//   const [showFooter, setShowFooter] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       // 페이지 전체 높이와 현재 스크롤 위치 계산
//       const windowHeight = window.innerHeight;
//       const documentHeight = Math.max(
//         document.body.scrollHeight,
//         document.body.offsetHeight,
//         document.documentElement.clientHeight,
//         document.documentElement.scrollHeight,
//         document.documentElement.offsetHeight,
//       );
//       const scrollTop =
//         window.pageYOffset || document.documentElement.scrollTop;

//       // 하단에 도달했는지 확인 (약간의 여유값 추가)
//       const isAtBottom = scrollTop + windowHeight >= documentHeight - 10;
//       setShowFooter(isAtBottom);
//     };

//     // 초기 계산
//     handleScroll();

//     // 스크롤 이벤트 리스너 등록
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     window.addEventListener('resize', handleScroll, { passive: true });

//     // 컴포넌트 언마운트 시 이벤트 리스너 제거
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       window.removeEventListener('resize', handleScroll);
//     };
//   }, [location.pathname]); // 라우트 변경 시에도 재계산

//   const handleLogin = async (email: string, password: string) => {
//     try {
//       await login(email, password);
//       setShowLoginForm(false);
//     } catch (error) {
//       console.error('Login failed:', error);
//     }
//   };

//   const handleLogout = () => logout();
//   const handleLoginClick = () => setShowLoginForm(true);
//   const handleSignupClick = () => setShowChecklistCard(true);

//   const handleChecklistComplete = (selectedItems: string[]) => {
//     // 체크리스트 완료 후 회원가입 진행
//     console.log('Selected items:', selectedItems);
//     setShowChecklistCard(false);
//     setShowSignupForm(true);
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header - Landing과 Checklist 페이지에서는 숨김 */}
//       {!hideLayout && (
//         <Header
//           isLoggedIn={isLoggedIn}
//           userName={isLoggedIn && user ? user.name : undefined}
//           profileImgUrl={isLoggedIn ? '' : undefined}
//           currentTheme={theme}
//           onChangeTheme={setTheme}
//           onLoginClick={handleLoginClick}
//           onSignupClick={handleSignupClick}
//           onLogout={handleLogout}
//           // transparent 속성을 명시적으로 전달하지 않으면 Header 내부에서 자동 판단
//         />
//       )}

//       {/* Main Content */}
//       <main className="flex-1 relative">
//         {/* Header가 fixed이므로 컨텐츠에 상단 패딩 추가 (Header 높이만큼) */}
//         <div className={!hideLayout ? 'pt-24' : ''}>
//           <Outlet />
//         </div>
//       </main>

//       {/* Footer: 하단에 도달했을 때만 표시 */}
//       {!hideLayout && showFooter && <Footer />}

//       {showLoginForm && (
//         <AnimatedModal
//           open={showLoginForm}
//           onClose={() => setShowLoginForm(false)}
//           size="md"
//         >
//           <LoginForm
//             isOpen={true} // 내부 로직이 isOpen을 요구한다면 true로 고정
//             onClose={() => setShowLoginForm(false)}
//             onLogin={handleLogin}
//           />
//         </AnimatedModal>
//       )}
//       {/* 체크리스트 카드 → 회원가입 모달 순서 */}
//       {showChecklistCard && (
//         <WeddingChecklistCard
//           onComplete={handleChecklistComplete}
//           onClose={() => setShowChecklistCard(false)}
//         />
//       )}

//       {showSignupForm && (
//         <div className="modal-overlay">
//           <div className="modal-content w-full max-w-md">
//             <SignupForm
//               onSuccess={(userData) => {
//                 console.log('Signup success:', userData);
//                 setShowSignupForm(false);
//               }}
//               onLoginClick={() => {
//                 setShowSignupForm(false);
//                 setShowLoginForm(true);
//               }}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// // src/layouts/MainLayout.tsx
// import { useEffect, useState } from 'react';
// import { useLocation, Outlet } from 'react-router-dom';
// import Header from '../components/common/Header';
// import Footer from '../components/common/Footer';
// import { useAuth } from '../contexts/AuthContext';
// import LoginForm from '../components/auth/LoginForm';
// import SignupForm from '../components/auth/SignupForm';
// import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';
// import AnimatedModal from '../components/common/AnimatedModal';

// export default function MainLayout() {
//   const location = useLocation();
//   const { isLoggedIn, user, login, logout } = useAuth();
//   const [theme, setTheme] = useState<'bright' | 'dark' | 'outdoor'>('bright');
//   const [showLoginForm, setShowLoginForm] = useState(false);
//   const [showSignupForm, setShowSignupForm] = useState(false);
//   const [showChecklistCard, setShowChecklistCard] = useState(false);

//   // 특정 경로(Landing, Checklist)에서 Header/Footer 숨김
//   const isLandingPage = location.pathname === '/';
//   const isChecklistPage = location.pathname === '/checklist';
//   const hideLayout = isLandingPage || isChecklistPage;

//   const handleLogin = async (email: string, password: string) => {
//     try {
//       await login(email, password);
//       setShowLoginForm(false);
//     } catch (error) {
//       console.error('Login failed:', error);
//     }
//   };

//   const handleLogout = () => logout();
//   const handleLoginClick = () => setShowLoginForm(true);
//   const handleSignupClick = () => setShowChecklistCard(true);

//   const handleChecklistComplete = (selectedItems: string[]) => {
//     // 체크리스트 완료 후 회원가입 진행
//     console.log('Selected items:', selectedItems);
//     setShowChecklistCard(false);
//     setShowSignupForm(true);
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header - Landing과 Checklist 페이지에서는 숨김 */}
//       {!hideLayout && (
//         <Header
//           isLoggedIn={isLoggedIn}
//           userName={isLoggedIn && user ? user.name : undefined}
//           profileImgUrl={isLoggedIn ? '' : undefined}
//           currentTheme={theme}
//           onChangeTheme={setTheme}
//           onLoginClick={handleLoginClick}
//           onSignupClick={handleSignupClick}
//           onLogout={handleLogout}
//           // transparent 속성을 명시적으로 전달하지 않으면 Header 내부에서 자동 판단
//         />
//       )}

//       {/* Main Content */}
//       <main className="flex-1 relative">
//         {/* Header가 fixed이므로 컨텐츠에 상단 패딩 추가 (Header 높이만큼) */}
//         <div className={!hideLayout ? 'pt-24' : ''}>
//           <Outlet />
//         </div>
//       </main>

//       {/* Footer: 항상 표시 */}
//       {!hideLayout && <Footer />}

//       {showLoginForm && (
//         <AnimatedModal
//           open={showLoginForm}
//           onClose={() => setShowLoginForm(false)}
//           size="md"
//         >
//           <LoginForm
//             isOpen={true} // 내부 로직이 isOpen을 요구한다면 true로 고정
//             onClose={() => setShowLoginForm(false)}
//             onLogin={handleLogin}
//           />
//         </AnimatedModal>
//       )}
//       {/* 체크리스트 카드 → 회원가입 모달 순서 */}
//       {showChecklistCard && (
//         <WeddingChecklistCard
//           onComplete={handleChecklistComplete}
//           onClose={() => setShowChecklistCard(false)}
//         />
//       )}

//       {showSignupForm && (
//         <div className="modal-overlay">
//           <div className="modal-content w-full max-w-md">
//             <SignupForm
//               onSuccess={(userData) => {
//                 console.log('Signup success:', userData);
//                 setShowSignupForm(false);
//               }}
//               onLoginClick={() => {
//                 setShowSignupForm(false);
//                 setShowLoginForm(true);
//               }}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/layouts/MainLayout.tsx
// import { useEffect, useState } from 'react';
// import { useLocation, Outlet, useNavigate } from 'react-router-dom';
// import Header from '../components/common/Header';
// import Footer from '../components/common/Footer';
// import { useAuth } from '../contexts/AuthContext';
// import LoginForm from '../components/auth/LoginForm';
// import SignupForm from '../components/auth/SignupForm';
// import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';
// import AnimatedModal from '../components/common/AnimatedModal';

// export default function MainLayout() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { isLoggedIn, user, login, logout } = useAuth();
//   const [theme, setTheme] = useState<'bright' | 'dark' | 'outdoor'>('bright');
//   const [showLoginForm, setShowLoginForm] = useState(false);
//   const [showSignupForm, setShowSignupForm] = useState(false);
//   const [showChecklistCard, setShowChecklistCard] = useState(false);

//   // 특정 경로(Landing, Checklist)에서 Header/Footer 숨김
//   const isLandingPage = location.pathname === '/';
//   const isChecklistPage = location.pathname === '/checklist';
//   const hideLayout = isLandingPage || isChecklistPage;

//   const handleLogin = async (email: string, password: string) => {
//     try {
//       // login 함수가 실제 서버 검증을 수행한다고 가정
//       const result = await login(email, password);
      
//       // 로그인 성공 시에만 실행
//       if (result && result.success) {
//         setShowLoginForm(false);
//         navigate('/home');
//       }
//       // 실제 AuthContext의 login이 성공/실패를 반환하지 않는다면
//       // 로그인 후 isLoggedIn 상태로 확인할 수도 있음
//     } catch (error) {
//       console.error('Login failed:', error);
//       // 에러는 LoginForm에서 처리하도록 throw
//       throw error;
//     }
//   };

//   const handleLogout = () => logout();
//   const handleLoginClick = () => setShowLoginForm(true);
//   const handleSignupClick = () => setShowChecklistCard(true);

//   const handleChecklistComplete = (selectedItems: string[]) => {
//     // 체크리스트 완료 후 회원가입 진행
//     console.log('Selected items:', selectedItems);
//     setShowChecklistCard(false);
//     setShowSignupForm(true);
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* Header - Landing과 Checklist 페이지에서는 숨김 */}
//       {!hideLayout && (
//         <Header
//           isLoggedIn={isLoggedIn}
//           userName={isLoggedIn && user ? user.name : undefined}
//           profileImgUrl={isLoggedIn ? '' : undefined}
//           currentTheme={theme}
//           onChangeTheme={setTheme}
//           onLoginClick={handleLoginClick}
//           onSignupClick={handleSignupClick}
//           onLogout={handleLogout}
//           // transparent 속성을 명시적으로 전달하지 않으면 Header 내부에서 자동 판단
//         />
//       )}

//       {/* Main Content */}
//       <main className="flex-1 relative">
//         {/* Header가 fixed이므로 컨텐츠에 상단 패딩 추가 (Header 높이만큼) */}
//         <div className={!hideLayout ? 'pt-24' : ''}>
//           <Outlet />
//         </div>
//       </main>

//       {/* Footer: 항상 표시 */}
//       {!hideLayout && <Footer />}

//       {showLoginForm && (
//         <AnimatedModal
//           open={showLoginForm}
//           onClose={() => setShowLoginForm(false)}
//           size="md"
//         >
//           <LoginForm
//             isOpen={true}
//             onClose={() => setShowLoginForm(false)}
//             onLogin={handleLogin}
//           />
//         </AnimatedModal>
//       )}
//       {/* 체크리스트 카드 → 회원가입 모달 순서 */}
//       {showChecklistCard && (
//         <WeddingChecklistCard
//           onComplete={handleChecklistComplete}
//           onClose={() => setShowChecklistCard(false)}
//         />
//       )}

//       {showSignupForm && (
//         <div className="modal-overlay">
//           <div className="modal-content w-full max-w-md">
//             <SignupForm
//               onSuccess={(userData) => {
//                 console.log('Signup success:', userData);
//                 setShowSignupForm(false);
//               }}
//               onLoginClick={() => {
//                 setShowSignupForm(false);
//                 setShowLoginForm(true);
//               }}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useLocation, Outlet, useNavigate } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import { useUserStore } from "../store/useUserStore";
import LoginForm from "../components/auth/LoginForm";
import SignupForm from "../components/auth/SignupForm";
import WeddingChecklistCard from "../components/wedding/WeddingChecklistCard";
import AnimatedModal from "../components/common/AnimatedModal";
import {
  saveChecklistData,
  getChecklistData,
  clearChecklistData,
} from "../utils/checklistStorage";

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

  const isLandingPage = location.pathname === "/";
  const isChecklistPage = location.pathname === "/checklist";
  const hideLayout = isLandingPage || isChecklistPage;

  // 에러 자동 클리어
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => clearError(), 3000);
    return () => clearTimeout(t);
  }, [error, clearError]);

  const handleLogin = async (email: string, password: string) => {
    console.log('MainLayout: 로그인 시작');
    const ok = await login(email, password);
    console.log('MainLayout: 로그인 결과:', ok);
    
    if (ok) {
      console.log('MainLayout: 로그인 성공 - 모달 닫기');
      setShowLoginForm(false);
      
      // ✅ 페이지 새로고침 대신 navigate 사용 (상태 관리가 제대로 되면 새로고침 불필요)
      setTimeout(() => {
        console.log('MainLayout: /home으로 이동');
        navigate('/home');
      }, 100);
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
    const ttl = getChecklistData();
    clearChecklistData();
    setShowSignupForm(false);
  };

  // Header 테마 변환용
  const headerTheme =
    theme === "bright_day" ? "bright" : theme === "dark_night" ? "dark" : "outdoor";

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
              t === "bright" ? "bright_day" : t === "dark" ? "dark_night" : "outdoor_wedding"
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
        <div className={!hideLayout ? "pt-24" : ""}>
          <Outlet />
        </div>
      </main>

      {!hideLayout && <Footer />}

      {/* 로그인 에러 표시 */}
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm">{error}</span>
            <button onClick={clearError} className="ml-4 text-red-700 hover:text-red-900">
              ×
            </button>
          </div>
        </div>
      )}

      {/* 로그인 모달 */}
      {showLoginForm && (
        <AnimatedModal open={showLoginForm} onClose={() => setShowLoginForm(false)} size="md">
          <LoginForm isOpen={true} onClose={() => setShowLoginForm(false)} onLogin={handleLogin} />
        </AnimatedModal>
      )}

      {/* 체크리스트 카드 → 회원가입 모달 */}
      {showChecklistCard && (
        <WeddingChecklistCard onComplete={handleChecklistComplete} onClose={() => setShowChecklistCard(false)} />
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