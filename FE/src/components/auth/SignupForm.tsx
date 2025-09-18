import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Phone, Calendar, Lock } from 'lucide-react';

// 기본 회원가입 데이터 타입 정의
interface SignupFormData {
  email: string;
  password: string;
  name: string;
  phone: string;
  birthDate: string;
  gender: 'female' | 'male' | 'other';
  agreeToTerms: boolean;
  agreeToPrivacy: boolean;
  agreeToMarketing: boolean;
}

// API 응답 타입 정의
interface SignupResponse {
  success: boolean;
  data?: {
    id: string;
    email: string;
    name: string;
    [key: string]: unknown;
  };
  message?: string;
}

// useSignup 훅 타입 정의
interface UseSignupReturn {
  signup: (data: SignupFormData) => Promise<SignupResponse>;
  submitting: boolean;
  error: string | null;
  setError?: (error: string | null) => void;
}

interface SignupFormProps {
  defaultEmail?: string;
  onSuccess?: (userData: SignupResponse['data']) => void;
  onLoginClick?: () => void;
}

/** 뷰 전용 폼 타입: 실제 API 페이로드(SignupFormData)에 없는 confirmPassword를 추가 */
type SignupFormView = SignupFormData & {
  confirmPassword: string;
};

/** 필드별 에러 로컬 관리 */
type FormErrors = Partial<Record<
  keyof SignupFormView,
  string
>>;

// useSignup 훅 모킹 (실제 구현체가 없으므로)
const useSignup = (): UseSignupReturn => {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = async (data: SignupFormData): Promise<SignupResponse> => {
    setSubmitting(true);
    try {
      // 실제 API 호출 로직이 여기에 들어갑니다
      await new Promise(resolve => setTimeout(resolve, 1000)); // 시뮬레이션
      
      // 성공 응답 시뮬레이션
      return {
        success: true,
        data: {
          id: '1',
          email: data.email,
          name: data.name,
        }
      };
    } catch {
      return {
        success: false,
        message: '회원가입에 실패했습니다.'
      };
    } finally {
      setSubmitting(false);
    }
  };

  return { signup, submitting, error, setError };
};

  const SignupForm: React.FC<SignupFormProps> = ({ defaultEmail, onSuccess, onLoginClick }) => {
  const { signup, submitting, error: globalError, setError } = useSignup();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState<SignupFormView>({
    email: defaultEmail ?? '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    birthDate: '',
    gender: 'female',
    agreeToTerms: false,
    agreeToPrivacy: false,
    agreeToMarketing: false,
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target;
    const { name } = target;

    // 체크박스/그 외 입력 분기
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: (target as HTMLInputElement).value }));
    }

    // 변경 시 해당 필드 에러는 즉시 지워줌
    setFormErrors(prev => ({ ...prev, [name]: undefined }));
    if (setError) {
      setError(null); // 글로벌 에러도 클리어 (setError가 존재할 때만)
    }
  };

  // 간단한 클라이언트 검증
  const validate = (): boolean => {
    const next: FormErrors = {};

    // 이메일 검증
    if (!formData.email) {
      next.email = '이메일을 입력하세요.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = '올바른 이메일 형식을 입력하세요.';
    }

    // 비밀번호 검증
    if (!formData.password) {
      next.password = '비밀번호를 입력하세요.';
    } else if (formData.password.length < 8) {
      next.password = '비밀번호는 8자 이상이어야 해요.';
    }

    // 비밀번호 확인 검증
    if (!formData.confirmPassword) {
      next.confirmPassword = '비밀번호를 한번 더 입력하세요.';
    } else if (formData.password && formData.password !== formData.confirmPassword) {
      next.confirmPassword = '비밀번호가 일치하지 않습니다.';
    }

    // 이름 검증
    if (!formData.name.trim()) {
      next.name = '이름을 입력하세요.';
    }

    // 전화번호 검증
    if (!formData.phone) {
      next.phone = '전화번호를 입력하세요.';
    } else if (!/^\d{3}-\d{4}-\d{4}$/.test(formData.phone)) {
      next.phone = '올바른 전화번호 형식을 입력하세요 (010-1234-5678).';
    }

    // 생년월일 검증
    if (!formData.birthDate) {
      next.birthDate = '생년월일을 선택하세요.';
    }

    // 필수 약관 동의 검증
    if (!formData.agreeToTerms) {
      next.agreeToTerms = '이용약관에 동의가 필요해요.';
    }
    if (!formData.agreeToPrivacy) {
      next.agreeToPrivacy = '개인정보 처리방침에 동의가 필요해요.';
    }

    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      // confirmPassword는 API 페이로드에 포함하지 않음
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...payload } = formData;

      const result = await signup(payload);

      if (result?.success && result?.data) {
        onSuccess?.(result.data);
      } else if (!result?.success && result?.message) {
        if (setError) {
          setError(result.message);
        }
      }
    } catch (error) {
      console.error('Signup error:', error);
      if (setError) {
        setError('회원가입 중 오류가 발생했습니다. 다시 시도해주세요.');
      }
    }
  };

  const formatPhoneNumber = (value: string): string => {
    const numbers = value.replace(/[^\d]/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData(prev => ({ ...prev, phone: formatted }));
    setFormErrors(prev => ({ ...prev, phone: undefined }));
  };

  return (
    <div className="w-full">
      <div className="space-y-6">
        <div>
          <p className="text-center text-sm text-gray-600">
            이미 계정이 있으신가요?{' '}
            <button
              type="button"
              onClick={onLoginClick}
              className="font-medium text-pink-600 hover:text-pink-500"
            >
              로그인하기
            </button>
          </p>

          {/* 글로벌 에러(서버 응답 등) */}
          {globalError && (
            <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
              {globalError}
            </div>
          )}
        </div>

        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* 이메일 */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">이메일</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email" 
                  name="email" 
                  type="email" 
                  autoComplete="email" 
                  required
                  value={formData.email} 
                  onChange={handleInputChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.email ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
                  placeholder="이메일을 입력하세요"
                />
              </div>
              {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
            </div>

            {/* 비밀번호 */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">비밀번호</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password" 
                  name="password" 
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password" 
                  required 
                  value={formData.password} 
                  onChange={handleInputChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.password ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
                  placeholder="비밀번호를 입력하세요"
                />
                <button 
                  type="button" 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                </button>
              </div>
              {formErrors.password && <p className="mt-1 text-sm text-red-600">{formErrors.password}</p>}
            </div>

            {/* 비밀번호 확인 */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">비밀번호 확인</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword" 
                  name="confirmPassword" 
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password" 
                  required 
                  value={formData.confirmPassword} 
                  onChange={handleInputChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
                  placeholder="비밀번호를 다시 입력하세요"
                />
                <button 
                  type="button" 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "비밀번호 확인 숨기기" : "비밀번호 확인 보기"}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                </button>
              </div>
              {formErrors.confirmPassword && <p className="mt-1 text-sm text-red-600">{formErrors.confirmPassword}</p>}
            </div>

            {/* 이름 */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">이름</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="name" 
                  name="name" 
                  type="text" 
                  autoComplete="name" 
                  required
                  value={formData.name} 
                  onChange={handleInputChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.name ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
                  placeholder="이름을 입력하세요"
                />
              </div>
              {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
            </div>

            {/* 전화번호 */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">전화번호</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="phone" 
                  name="phone" 
                  type="tel" 
                  autoComplete="tel" 
                  required
                  value={formData.phone} 
                  onChange={handlePhoneChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.phone ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
                  placeholder="010-1234-5678"
                />
              </div>
              {formErrors.phone && <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>}
            </div>

            {/* 생년월일 */}
            <div>
              <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700">생년월일</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="birthDate" 
                  name="birthDate" 
                  type="date" 
                  required
                  value={formData.birthDate} 
                  onChange={handleInputChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.birthDate ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
                />
              </div>
              {formErrors.birthDate && <p className="mt-1 text-sm text-red-600">{formErrors.birthDate}</p>}
            </div>

            {/* 성별 */}
            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700">성별</label>
              <select
                id="gender" 
                name="gender" 
                value={formData.gender} 
                onChange={handleInputChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
              >
                <option value="female">여성</option>
                <option value="male">남성</option>
                <option value="other">기타</option>
              </select>
            </div>

            {/* 약관 동의 */}
            <div className="space-y-2">
              <CheckRow
                id="agreeToTerms" 
                label={<><span className="text-red-500">*</span> 이용약관에 동의합니다</>}
                checked={formData.agreeToTerms} 
                onChange={handleInputChange}
                error={formErrors.agreeToTerms}
              />
              <CheckRow
                id="agreeToPrivacy" 
                label={<><span className="text-red-500">*</span> 개인정보 처리방침에 동의합니다</>}
                checked={formData.agreeToPrivacy} 
                onChange={handleInputChange}
                error={formErrors.agreeToPrivacy}
              />
              <CheckRow
                id="agreeToMarketing" 
                label={<>마케팅 정보 수신에 동의합니다 (선택)</>}
                checked={formData.agreeToMarketing} 
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={submitting}
              className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
                submitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500'
              }`}
            >
              {submitting ? '가입 중...' : '회원가입'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface CheckRowProps {
  id: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

function CheckRow({ id, label, checked, onChange, error }: CheckRowProps) {
  return (
    <div>
      <div className="flex items-center">
        <input
          id={id} 
          name={id} 
          type="checkbox" 
          checked={checked} 
          onChange={onChange}
          className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
        />
        <label htmlFor={id} className="ml-2 block text-sm text-gray-900">{label}</label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default SignupForm;