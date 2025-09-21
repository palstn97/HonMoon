import { useState } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import WeddingChecklistCard from '../components/wedding/WeddingChecklistCard';

export default function MainLayout() {
  const location = useLocation();
  const { isLoggedIn, user, login, logout } = useAuth();

  const [theme, setTheme] = useState<'bright' | 'dark' | 'outdoor'>('bright');
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [showChecklistCard, setShowChecklistCard] = useState(false);

  // 특정 경로(Landing,Cheklist)에서 Header/Footer 숨김
  const isLandingPage = location.pathname === '/';
  const isChecklistPage = location.pathname === '/checklist';
  const hideLayout = isLandingPage || isChecklistPage;

  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      setShowLoginForm(false);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = () => logout();
  const handleLoginClick = () => setShowLoginForm(true);
  const handleSignupClick = () => setShowChecklistCard(true);

  const handleChecklistComplete = (selectedItems: string[]) => {
    console.log('Selected items:', selectedItems);
    setShowChecklistCard(false);
    setShowSignupForm(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ✅ /, /checklist에서는 Header/Footer 숨김 */}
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
        />
      )}

      {/* ✅ Header fixed 대응 padding-top */}
      <main className={`flex-1 ${!hideLayout ? 'pt-24' : ''}`}>
        <Outlet />
      </main>

      {!hideLayout && <Footer />}

      {showLoginForm && (
        <LoginForm
          isOpen={showLoginForm}
          onClose={() => setShowLoginForm(false)}
          onLogin={handleLogin}
        />
      )}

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
