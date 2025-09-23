// components/auth/LoginForm.tsx
import { useEffect, useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
  logoSrc?: string;
  logoAlt?: string;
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
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isClosing, setIsClosing] = useState(false);   // ✅ 누락 복구
  const [isShown, setIsShown] = useState(false);       // 첫 등장 애니메이션 트리거

  // ESC 닫기 (isOpen일 때만 바인딩)
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // open될 때: 닫힘상태 해제 → 다음 프레임에 show 추가 (첫 렌더 애니메이션)
  useEffect(() => {
    if (isOpen) {
      setIsClosing(false);
      setIsShown(false);
      const id = requestAnimationFrame(() => setIsShown(true));
      return () => cancelAnimationFrame(id);
    } else {
      setIsShown(false);
    }
  }, [isOpen]);

  const HANDLE_ANIM_MS = 200; // index.css의 --modal-duration과 맞추기
  const handleClose = () => {
    setIsClosing(true);   // show 제거 → fade-out
    setIsShown(false);
    setTimeout(() => {
      setEmail('');
      setPassword('');
      setErrors({});
      onClose();          // 언마운트
    }, HANDLE_ANIM_MS);
  };

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!email) next.email = '이메일을 입력해주세요';
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = '올바른 이메일 형식을 입력해주세요';
    if (!password) next.password = '비밀번호를 입력해주세요';
    else if (password.length < 6) next.password = '비밀번호는 6자 이상이어야 합니다';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onLogin(email, password);
  };

  // 닫힘 애니메이션 중엔 DOM 유지, 평소엔 언마운트
  if (!isOpen && !isClosing) return null;

  const rootOpenClass = isShown && !isClosing ? 'show' : '';

  return (
    <div role="dialog" aria-modal="true" className={`modal-root ${rootOpenClass}`}>
      {/* Backdrop */}
      <div className="modal-backdrop" onClick={handleClose} aria-hidden="true" />

      {/* Card */}
      <div className="modal-card w-full max-w-md rounded-2xl bg-white shadow-2xl p-8 text-gray-900">
        {/* 닫기 */}
        <button
          onClick={handleClose}
          aria-label="닫기"
          className="absolute top-3 right-3 rounded-full p-1 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-700/40"
        >
          <X size={20} />
        </button>

        {/* 로고 */}
        <div className="mb-6">
          <div className="flex items-center justify-center select-none">
            <img src={logoSrc} alt={logoAlt} className="h-12 w-auto" draggable={false} />
          </div>
        </div>

        {/* 타이틀 */}
        <div className="mb-6 text-center">
          <h2 className="text-xl font-semibold text-gray-900">로그인</h2>
          <p className="text-gray-600 text-sm mt-1">혼문에 오신 것을 환영합니다</p>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 이메일 */}
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1">
              이메일
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 border rounded-xl bg-white text-gray-900 placeholder-gray-400 caret-amber-600
                          focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600 transition-all ${
                            errors.email ? 'border-red-500' : 'border-gray-300'
                          }`}
              placeholder="이메일을 입력하세요"
              autoComplete="email"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* 비밀번호 */}
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1">
              비밀번호
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 pr-12 border rounded-xl bg-white text-gray-900 placeholder-gray-400 caret-amber-600
                            focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600 transition-all ${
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
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* 옵션/링크 */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-gray-600">로그인 상태 유지</span>
            </label>
            <button type="button" className="text-sm text-amber-600 hover:opacity-80 transition-opacity">
              비밀번호 찾기
            </button>
          </div>

          {/* 제출 */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-amber-600 text-white rounded-xl font-medium hover:bg-amber-700 transition-all shadow-sm hover:shadow-md"
          >
            로그인
          </button>
        </form>

        {/* 회원가입 유도 */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            계정이 없으신가요?{' '}
            <Link to="/signup" onClick={handleClose} className="text-amber-600 hover:opacity-80 font-medium transition-opacity inline-block">
              회원가입
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
