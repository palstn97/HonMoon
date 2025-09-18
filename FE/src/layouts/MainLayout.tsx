import { type ReactNode, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import { useAuth } from "../contexts/AuthContext";
import LoginForm from "../components/auth/LoginForm";
import SignupForm from "../components/auth/SignupForm";
import WeddingChecklistCard from "../components/wedding/WeddingChecklistCard";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const location = useLocation();
  const { isLoggedIn, user, login, logout, signup } = useAuth();
  const [theme, setTheme] = useState<"bright" | "dark" | "outdoor">("bright");
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [showChecklistCard, setShowChecklistCard] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      setShowLoginForm(false);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleLoginClick = () => {
    setShowLoginForm(true);
  };

  const handleSignupClick = () => {
    setShowChecklistCard(true);
  };

  const handleSignup = async (userData: any) => {
    try {
      await signup(userData);
      setShowSignupForm(false);
      setShowChecklistCard(false);
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };

  const handleChecklistComplete = (selectedItems: string[]) => {
    console.log('Selected items:', selectedItems);
    setShowChecklistCard(false);
    setShowSignupForm(true);
  };

  const isLandingPage = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!isLandingPage && (
        <Header
          isLoggedIn={isLoggedIn}
          userName={isLoggedIn && user ? user.name : undefined}
          profileImgUrl={isLoggedIn ? "" : undefined}
          currentTheme={theme}
          onChangeTheme={setTheme}
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
          onLogout={handleLogout}
        />
      )}
      <main className="flex-1">
          {children}
      </main>
      {!isLandingPage && (
        <div>
          <Footer />
        </div>
      )}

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
