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

// src/layouts/MainLayout.tsx
import { useEffect, useState } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';
import AnimatedModal from '../components/common/AnimatedModal';

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, user, login, logout } = useAuth();
  const [theme, setTheme] = useState<'bright' | 'dark' | 'outdoor'>('bright');
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [showChecklistCard, setShowChecklistCard] = useState(false);

  // 특정 경로(Landing, Checklist)에서 Header/Footer 숨김
  const isLandingPage = location.pathname === '/';
  const isChecklistPage = location.pathname === '/checklist';
  const hideLayout = isLandingPage || isChecklistPage;

  const handleLogin = async (email: string, password: string) => {
    try {
      // login 함수가 실제 서버 검증을 수행한다고 가정
      const result = await login(email, password);
      
      // 로그인 성공 시에만 실행
      if (result && result.success) {
        setShowLoginForm(false);
        navigate('/home');
      }
      // 실제 AuthContext의 login이 성공/실패를 반환하지 않는다면
      // 로그인 후 isLoggedIn 상태로 확인할 수도 있음
    } catch (error) {
      console.error('Login failed:', error);
      // 에러는 LoginForm에서 처리하도록 throw
      throw error;
    }
  };

  const handleLogout = () => logout();
  const handleLoginClick = () => setShowLoginForm(true);
  const handleSignupClick = () => setShowChecklistCard(true);

  const handleChecklistComplete = (selectedItems: string[]) => {
    // 체크리스트 완료 후 회원가입 진행
    console.log('Selected items:', selectedItems);
    setShowChecklistCard(false);
    setShowSignupForm(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Landing과 Checklist 페이지에서는 숨김 */}
      {!hideLayout && (
        <Header
          isLoggedIn={isLoggedIn}
          userName={isLoggedIn && user ? user.name : undefined}
          profileImgUrl={isLoggedIn ? '' : undefined}
          currentTheme={theme}
          onChangeTheme={setTheme}
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
          onLogout={handleLogout}
          // transparent 속성을 명시적으로 전달하지 않으면 Header 내부에서 자동 판단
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