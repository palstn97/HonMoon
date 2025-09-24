// // components/auth/LoginForm.tsx
// import { useEffect, useState, useRef } from 'react';
// import { Eye, EyeOff, LogIn } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import BaseModal from '../common/BaseModal';

// export interface LoginFormProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onLogin: (email: string, password: string) => void;
//   logoSrc?: string;
//   logoAlt?: string;
//   brand?: string;
// }

// export default function LoginForm({
//   isOpen,
//   onClose,
//   onLogin,
//   logoSrc = '/logo_2.png',
//   logoAlt = '혼문 로고',
// }: LoginFormProps) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
//   const emailRef = useRef<HTMLInputElement>(null);

//   // Focus first input when modal opens
//   useEffect(() => {
//     if (isOpen) {
//       setTimeout(() => emailRef.current?.focus(), 100);
//     }
//   }, [isOpen]);

//   const handleClose = () => {
//     setEmail('');
//     setPassword('');
//     setErrors({});
//     onClose();
//   };

//   const validate = () => {
//     const next: { email?: string; password?: string } = {};
//     if (!email) next.email = '이메일을 입력해주세요';
//     else if (!/\S+@\S+\.\S+/.test(email)) next.email = '올바른 이메일 형식을 입력해주세요';
//     if (!password) next.password = '비밀번호를 입력해주세요';
//     else if (password.length < 6) next.password = '비밀번호는 6자 이상이어야 합니다';
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;
//     onLogin(email, password);
//   };

//   return (
//     <BaseModal isOpen={isOpen} onClose={handleClose} titleId="login-title" descId="login-desc">
//       {/* Header */}
//       <div className="mb-6 flex flex-col items-center text-center">
//         <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white">
//           <LogIn className="h-5 w-5" />
//         </div>
//         <h2 id="login-title" className="text-lg font-semibold text-slate-900">
//           로그인
//         </h2>
//         <p id="login-desc" className="mt-1 text-sm text-slate-500">
//           혼문에 오신 것을 환영합니다
//         </p>
//       </div>

//       {/* Logo */}
//       <div className="mb-6 flex items-center justify-center">
//         <img src={logoSrc} alt={logoAlt} className="h-12 w-auto" draggable={false} />
//       </div>

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Email */}
//         <div>
//           <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-2">
//             이메일
//           </label>
//           <input
//             ref={emailRef}
//             id="login-email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className={`w-full px-4 py-3 border rounded-xl bg-white text-slate-900 placeholder-slate-400
//                        focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition-all ${
//                          errors.email ? 'border-red-300' : 'border-slate-200'
//                        }`}
//             placeholder="이메일을 입력하세요"
//             autoComplete="email"
//           />
//           {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
//         </div>

//         {/* Password */}
//         <div>
//           <label htmlFor="login-password" className="block text-sm font-medium text-slate-700 mb-2">
//             비밀번호
//           </label>
//           <div className="relative">
//             <input
//               id="login-password"
//               type={showPassword ? 'text' : 'password'}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className={`w-full px-4 py-3 pr-12 border rounded-xl bg-white text-slate-900 placeholder-slate-400
//                          focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition-all ${
//                            errors.password ? 'border-red-300' : 'border-slate-200'
//                          }`}
//               placeholder="비밀번호를 입력하세요"
//               autoComplete="current-password"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword((v) => !v)}
//               className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
//               aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
//             >
//               {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//             </button>
//           </div>
//           {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
//         </div>

//         {/* Options */}
//         <div className="flex items-center justify-between py-2">
//           <label className="flex items-center">
//             <input type="checkbox" className="mr-2 rounded border-slate-300" />
//             <span className="text-sm text-slate-600">로그인 상태 유지</span>
//           </label>
//           <button type="button" className="text-sm text-slate-600 hover:text-slate-800 transition-colors">
//             비밀번호 찾기
//           </button>
//         </div>

//         {/* Submit */}
//         <button
//           type="submit"
//           className="w-full py-3 px-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-black transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-300"
//         >
//           로그인
//         </button>
//       </form>

//       {/* Signup Link */}
//       <div className="mt-6 text-center">
//         <p className="text-slate-600">
//           계정이 없으신가요?{' '}
//           <Link
//             to="/signup"
//             onClick={handleClose}
//             className="text-slate-900 hover:text-slate-700 font-medium transition-colors inline-block"
//           >
//             회원가입
//           </Link>
//         </p>
//       </div>
//     </BaseModal>
//   );
// }

// components/auth/LoginForm.tsx
import { useEffect, useState, useRef } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BaseModal from '../common/BaseModal';

export interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
  /** 로그인 로직을 수행하고 성공/실패를 알려주세요 */
  onLogin: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  /** 회원가입 직후 프리필할 이메일 */
  initialEmail?: string;
  logoSrc?: string;
  logoAlt?: string;
  brand?: string;
}

export default function LoginForm({
  isOpen,
  onClose,
  onLogin,
  initialEmail = '',
  logoSrc = '/logo_2.png',
  logoAlt = '혼문 로고',
}: LoginFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; global?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  // 모달 열릴 때 포커스 + 이메일 프리필 갱신
  useEffect(() => {
    if (isOpen) {
      setEmail(initialEmail || '');
      setPassword('');
      setErrors({});
      setTimeout(() => emailRef.current?.focus(), 80);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialEmail]);

  const handleClose = () => {
    if (submitting) return; // 전송 중에는 닫기 방지
    setEmail('');
    setPassword('');
    setErrors({});
    onClose();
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      setErrors({});
      const res = await onLogin(email, password);
      if (res.ok) {
        onClose();              // 모달 닫기
        navigate('/home', { replace: true }); // 홈으로
      } else {
        setErrors((prev) => ({ ...prev, global: res.message || '로그인에 실패했습니다.' }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      titleId="login-title"
      descId="login-desc"
    >
      {/* Header */}
      <div className="mb-6 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-6 flex items-center justify-center">
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-12 w-auto"
            draggable={false}
          />
        </div>
        <h2 id="login-title" className="text-lg font-semibold text-slate-900">로그인</h2>
        <p id="login-desc" className="mt-1 text-sm text-slate-500">혼문에 오신 것을 환영합니다</p>
      </div>

      {/* Logo */}
      <div className="mb-6 flex items-center justify-center">
        <img src={logoSrc} alt={logoAlt} className="h-12 w-auto" draggable={false} />
      </div>

      {/* 서버/글로벌 에러 */}
      {errors.global && (
        <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {errors.global}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-2">이메일</label>
          <input
            ref={emailRef}
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-4 py-3 border rounded-xl bg-white text-slate-900 placeholder-slate-400
                       focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition-all ${
                         errors.email ? 'border-red-300' : 'border-slate-200'
                       }`}
            placeholder="이메일을 입력하세요"
            autoComplete="email"
            disabled={submitting}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-slate-700 mb-2">비밀번호</label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 pr-12 border rounded-xl bg-white text-slate-900 placeholder-slate-400
                         focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition-all ${
                           errors.password
                             ? 'border-red-300'
                             : 'border-slate-200'
                         }`}
              placeholder="비밀번호를 입력하세요"
              autoComplete="current-password"
              disabled={submitting}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
              disabled={submitting}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Options */}
        <div className="flex items-center justify-between py-2">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2 rounded border-slate-300" disabled={submitting} />
            <span className="text-sm text-slate-600">로그인 상태 유지</span>
          </label>
          <button type="button" className="text-sm text-slate-600 hover:text-slate-800 transition-colors" disabled={submitting}>
            비밀번호 찾기
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 px-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-black transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:opacity-60"
        >
          {submitting ? '로그인 중...' : '로그인'}
        </button>
      </form>

      {/* Signup Link */}
      <div className="mt-6 text-center">
        <p className="text-slate-600">
          계정이 없으신가요?{' '}
          <Link to="/signup" onClick={handleClose} className="text-slate-900 hover:text-slate-700 font-medium transition-colors inline-block">
            회원가입
          </Link>
        </p>
      </div>
    </BaseModal>
  );
}
