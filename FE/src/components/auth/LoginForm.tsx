// components/auth/LoginForm.tsx
import { useEffect, useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
  /** 상단 로고 이미지 경로 (기본: /logo_2.png) */
  logoSrc?: string;
  /** 로고 대체 텍스트 (기본: 혼문 로고) */
  logoAlt?: string;
  /** 로고 오른쪽에 붙는 브랜드 텍스트 (기본: 혼문) */
  brand?: string;
}

export default function LoginForm({
  isOpen,
  onClose,
  onLogin,
  logoSrc = '/logo_2.png',
  logoAlt = '혼문 로고',
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [isClosing, setIsClosing] = useState(false);

  // ESC로 닫기
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // 열릴 때 닫힘 상태 초기화
  useEffect(() => {
    if (isOpen) setIsClosing(false);
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setEmail('');
      setPassword('');
      setErrors({});
      onClose();
    }, 180);
  };

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!email) next.email = '이메일을 입력해주세요';
    else if (!/\S+@\S+\.\S+/.test(email))
      next.email = '올바른 이메일 형식을 입력해주세요';

    if (!password) next.password = '비밀번호를 입력해주세요';
    else if (password.length < 6)
      next.password = '비밀번호는 6자 이상이어야 합니다';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onLogin(email, password);
  };

  if (!isOpen && !isClosing) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen && !isClosing ? 'animate-in fade-in' : ''
      } ${isClosing ? 'pointer-events-none' : ''}`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 ${
          isClosing ? 'opacity-0' : 'opacity-100'
        }`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Card */}
      <div
        className={`relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-8 transition-all duration-300 ${
          isClosing
            ? 'opacity-0 translate-y-4 scale-95'
            : 'opacity-100 translate-y-0 scale-100 animate-in slide-in-from-bottom-4 zoom-in-95'
        }`}
      >
        {/* 닫기 */}
        <button
          onClick={handleClose}
          aria-label="닫기"
          className="absolute top-3 right-3 rounded-full p-1 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-700/40"
        >
          <X size={20} />
        </button>

        {/* ===== 로고 블록 ===== */}
        <div className="mb-6">
          <div className="flex items-center justify-center select-none">
            <img
              src={logoSrc}
              alt={logoAlt}
              className="h-12 w-auto"
              draggable={false}
            />
          </div>
        </div>

        {/* 타이틀/서브텍스트 */}
        <div className="mb-6 text-center">
          <h2 className="text-xl font-semibold text-gray-900">로그인</h2>
          <p className="text-gray-600 text-sm mt-1">
            혼문에 오신 것을 환영합니다
          </p>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 이메일 */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              이메일
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-theme-accent transition-all ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="이메일을 입력하세요"
              autoComplete="email"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* 비밀번호 */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              비밀번호
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 pr-12 border rounded-xl focus:outline-none focus:ring-2 focus:ring-theme-accent transition-all ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="비밀번호를 입력하세요"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* 옵션/링크 */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-gray-600">로그인 상태 유지</span>
            </label>
            <button
              type="button"
              className="text-sm text-theme-accent hover:opacity-80 transition-opacity"
            >
              비밀번호 찾기
            </button>
          </div>

          {/* 제출 */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-theme-accent text-theme-accent-contrast rounded-xl font-medium hover:opacity-90 transition-all shadow-sm hover:shadow-md"
          >
            로그인
          </button>
        </form>

        {/* 회원가입 유도 */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            계정이 없으신가요?{' '}
            <Link
              to="/signup"
              onClick={handleClose} // 모달 닫기
              className="text-theme-accent hover:opacity-80 font-medium transition-opacity inline-block"
            >
              회원가입
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
