import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (userData: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    try {
      // 실제 로그인 API 호출 시뮬레이션
      console.log('Login attempt:', { email, password });

      // 임시 사용자 데이터
      const userData = {
        id: '1',
        name: '홍길동',
        email: email
      };

      setUser(userData);
      setIsLoggedIn(true);

      // 로컬 스토리지에 저장
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
  };

  const signup = async (userData: any) => {
    try {
      // 실제 회원가입 API 호출 시뮬레이션
      console.log('Signup data:', userData);

      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email
      };

      setUser(newUser);
      setIsLoggedIn(true);

      // 로컬 스토리지에 저장
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('isLoggedIn', 'true');
    } catch (error) {
      console.error('Signup failed:', error);
      throw error;
    }
  };

  // 초기화 시 로컬 스토리지에서 로그인 상태 복원
  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedLoginStatus = localStorage.getItem('isLoggedIn');

    if (savedUser && savedLoginStatus === 'true') {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const value = {
    isLoggedIn,
    user,
    login,
    logout,
    signup
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};