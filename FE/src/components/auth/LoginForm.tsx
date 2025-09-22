// components/auth/LoginForm.tsx
import { useEffect, useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';

export interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
}

export default function LoginForm({ isOpen, onClose, onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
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

  // 닫힘 애니메이션 후 정리
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setEmail('');
      setPassword('');
      setErrors({});
      onClose();
    }, 180); // transition 시간과 맞춤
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

  // 닫힘 중이거나 열려있지 않으면 언마운트
  if (!isOpen && !isClosing) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      {/* 오버레이 */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-150 ${
          isClosing ? 'opacity-0' : 'opacity-100'
        }`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* 모달 카드 */}
      <div
        className={`relative w-full max-w-md rounded-xl bg-white shadow-xl p-6 transition-all duration-180
        ${isClosing ? 'opacity-0 translate-y-2 scale-[0.98]' : 'opacity-100 translate-y-0 scale-100'}`}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={handleClose}
          aria-label="닫기"
          className="absolute top-3 right-3 rounded-full p-1 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-700/40"
        >
          <X size={20} />
        </button>

        {/* 헤더 */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">로그인</h2>
          <p className="text-gray-600">혼문에 오신 것을 환영합니다</p>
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
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 ${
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
                className={`w-full px-3 py-2 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 ${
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
            <button
              type="button"
              className="text-sm text-pink-600 hover:text-pink-700"
              onClick={() => {
                // TODO: 비밀번호 찾기 라우팅 연결
              }}
            >
              비밀번호 찾기
            </button>
          </div>

          {/* 제출 */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg font-medium hover:from-pink-600 hover:to-rose-600 transition-colors"
          >
            로그인
          </button>
        </form>

        {/* 회원가입 유도 */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            계정이 없으신가요?{' '}
            <button
              type="button"
              className="text-pink-600 hover:text-pink-700 font-medium"
              onClick={() => {
                // 필요 시 여기서 onClose(); navigate('/signup') 호출 (부모에서 처리 권장)
                handleClose();
              }}
            >
              회원가입
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
