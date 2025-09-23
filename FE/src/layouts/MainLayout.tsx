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

import { useEffect, useState } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { useUserStore } from '../store/useUserStore';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';
import AnimatedModal from '../components/common/AnimatedModal';

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Zustand store 사용
  const { 
    isLoggedIn, 
    user, 
    login, 
    logout, 
    theme, 
    setTheme,
    error,
    clearError
  } = useUserStore();

  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [showChecklistCard, setShowChecklistCard] = useState(false);

  // 특정 경로(Landing, Checklist)에서 Header/Footer 숨김
  const isLandingPage = location.pathname === '/';
  const isChecklistPage = location.pathname === '/checklist';
  const hideLayout = isLandingPage || isChecklistPage;

  // Zustand의 에러가 있으면 자동으로 3초 후 클리어
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  const handleLogin = async (email: string, password: string) => {
    try {
      // Zustand store의 login 사용
      const success = await login(email, password);
      
      if (success) {
        setShowLoginForm(false);
        navigate('/home');
      }
      // 실패 시 에러는 store에서 관리되므로 별도 처리 불필요
    } catch (error) {
      console.error('Login failed:', error);
      // 에러는 이미 store에서 처리됨
    }
  };

  const handleLogout = () => {
    logout(); // Zustand store의 logout 사용
    navigate('/'); // 로그아웃 후 메인 페이지로 이동
  };

  const handleLoginClick = () => {
    clearError(); // 기존 에러 클리어
    setShowLoginForm(true);
  };

  const handleSignupClick = () => setShowChecklistCard(true);

  const handleChecklistComplete = (selectedItems: string[]) => {
    // 체크리스트 완료 후 회원가입 진행
    console.log('Selected items:', selectedItems);
    setShowChecklistCard(false);
    setShowSignupForm(true);
  };

  const handleThemeChange = (newTheme: 'bright' | 'dark' | 'outdoor') => {
    // theme 타입을 Zustand store에 맞게 변환
    const zustandTheme = newTheme === 'bright' ? 'bright_day' 
                        : newTheme === 'dark' ? 'dark_night' 
                        : 'outdoor_wedding';
    setTheme(zustandTheme);
  };

  // Header에서 사용할 theme 변환
  const headerTheme = theme === 'bright_day' ? 'bright' 
                    : theme === 'dark_night' ? 'dark' 
                    : 'outdoor';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Landing과 Checklist 페이지에서는 숨김 */}
      {!hideLayout && (
        <Header
          isLoggedIn={isLoggedIn}
          userName={isLoggedIn && user ? user.name : undefined}
          profileImgUrl={isLoggedIn ? '' : undefined}
          currentTheme={headerTheme}
          onChangeTheme={handleThemeChange}
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
          onLogout={handleLogout}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 relative">
        {/* Header가 fixed이므로 컨텐츠에 상단 패딩 추가 (Header 높이만큼) */}
        <div className={!hideLayout ? 'pt-24' : ''}>
          <Outlet />
        </div>
      </main>

      {/* Footer: 항상 표시 */}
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

      {/* 체크리스트 카드 → 회원가입 모달 순서 */}
      {showChecklistCard && (
        <WeddingChecklistCard
          onComplete={handleChecklistComplete}
          onClose={() => setShowChecklistCard(false)}
        />
      )}

      {showSignupForm && (
        <div className="modal-overlay">
          <div className="modal-content w-full max-w-md">
            <SignupForm
              onSuccess={(userData) => {
                console.log('Signup success:', userData);
                setShowSignupForm(false);
                // 회원가입 성공 시 홈으로 이동 (SignupForm에서 자동 로그인 처리)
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