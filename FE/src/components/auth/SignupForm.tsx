// import React, { useState } from 'react';
// import {
//   Eye,
//   EyeOff,
//   User,
//   Mail,
//   Lock,
//   Key,
//   Copy,
//   RefreshCw,
// } from 'lucide-react';

// // 기본 회원가입 데이터 타입 정의
// interface SignupFormData {
//   email: string;
//   password: string;
//   name: string;
//   inviteCode: string;
//   agreeToTerms: boolean;
//   agreeToPrivacy: boolean;
//   agreeToMarketing: boolean;
// }

// // API 응답 타입 정의
// interface SignupResponse {
//   success: boolean;
//   data?: {
//     id: string;
//     email: string;
//     name: string;
//     [key: string]: unknown;
//   };
//   message?: string;
// }

// // useSignup 훅 타입 정의
// interface UseSignupReturn {
//   signup: (data: SignupFormData) => Promise<SignupResponse>;
//   submitting: boolean;
//   error: string | null;
//   setError?: (error: string | null) => void;
// }

// interface SignupFormProps {
//   defaultEmail?: string;
//   onSuccess?: (userData: SignupResponse['data']) => void;
//   onLoginClick?: () => void; // ✅ 부모가 모달로 로그인 띄울 때 사용 (있으면 이 콜백 우선)
// }

// /** 뷰 전용 폼 타입: 실제 API 페이로드(SignupFormData)에 없는 confirmPassword를 추가 */
// type SignupFormView = SignupFormData & {
//   confirmPassword: string;
// };

// /** 필드별 에러 로컬 관리 */
// type FormErrors = Partial<Record<keyof SignupFormView, string>>;

// // useSignup 훅 모킹 (실제 구현체가 없으므로)
// const useSignup = (): UseSignupReturn => {
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const signup = async (data: SignupFormData): Promise<SignupResponse> => {
//     setSubmitting(true);
//     try {
//       // 실제 API 호출 로직이 여기에 들어갑니다
//       await new Promise((resolve) => setTimeout(resolve, 1000)); // 시뮬레이션

//       // 성공 응답 시뮬레이션
//       return {
//         success: true,
//         data: {
//           id: '1',
//           email: data.email,
//           name: data.name,
//         },
//       };
//     } catch {
//       return {
//         success: false,
//         message: '회원가입에 실패했습니다.',
//       };
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return { signup, submitting, error, setError };
// };

// const SignupForm: React.FC<SignupFormProps> = ({
//   defaultEmail,
//   onSuccess,
//   onLoginClick,
// }) => {
//   const { signup, submitting, error: globalError, setError } = useSignup();
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [formData, setFormData] = useState<SignupFormView>({
//     email: defaultEmail ?? '',
//     password: '',
//     confirmPassword: '',
//     name: '',
//     inviteCode: '',
//     agreeToTerms: false,
//     agreeToPrivacy: false,
//     agreeToMarketing: false,
//   });

//   const [formErrors, setFormErrors] = useState<FormErrors>({});
//   const [generatedCode, setGeneratedCode] = useState<string>('');
//   const [copySuccess, setCopySuccess] = useState<boolean>(false);

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
//   ) => {
//     const target = e.target;
//     const { name } = target;

//     // 체크박스/그 외 입력 분기
//     if (target instanceof HTMLInputElement && target.type === 'checkbox') {
//       setFormData((prev) => ({ ...prev, [name]: target.checked }));
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: (target as HTMLInputElement).value,
//       }));
//     }

//     // 변경 시 해당 필드 에러는 즉시 지워줌
//     setFormErrors((prev) => ({ ...prev, [name]: undefined }));
//     if (setError) setError(null); // 글로벌 에러도 클리어
//   };

//   // 간단한 클라이언트 검증
//   const validate = (): boolean => {
//     const next: FormErrors = {};

//     // 이메일 검증
//     if (!formData.email) {
//       next.email = '이메일을 입력하세요.';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       next.email = '올바른 이메일 형식을 입력하세요.';
//     }

//     // 비밀번호 검증
//     if (!formData.password) {
//       next.password = '비밀번호를 입력하세요.';
//     } else if (formData.password.length < 8) {
//       next.password = '비밀번호는 8자 이상이어야 해요.';
//     }

//     // 비밀번호 확인 검증
//     if (!formData.confirmPassword) {
//       next.confirmPassword = '비밀번호를 한번 더 입력하세요.';
//     } else if (
//       formData.password &&
//       formData.password !== formData.confirmPassword
//     ) {
//       next.confirmPassword = '비밀번호가 일치하지 않습니다.';
//     }

//     // 이름 검증
//     if (!formData.name.trim()) {
//       next.name = '이름을 입력하세요.';
//     }

//     // 초대코드 검증
//     if (!formData.inviteCode.trim()) {
//       next.inviteCode = '초대코드를 입력하세요.';
//     }

//     // 필수 약관 동의 검증
//     if (!formData.agreeToTerms) {
//       next.agreeToTerms = '이용약관에 동의가 필요해요.';
//     }
//     if (!formData.agreeToPrivacy) {
//       next.agreeToPrivacy = '개인정보 처리방침에 동의가 필요해요.';
//     }

//     setFormErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;

//     try {
//       // confirmPassword는 API 페이로드에 포함하지 않음
//       // eslint-disable-next-line @typescript-eslint/no-unused-vars
//       const { confirmPassword, ...payload } = formData;

//       const result = await signup(payload);

//       if (result?.success && result?.data) {
//         onSuccess?.(result.data);
//       } else if (!result?.success && result?.message) {
//         if (setError) setError(result.message);
//       }
//     } catch (error) {
//       console.error('Signup error:', error);
//       if (setError) {
//         setError('회원가입 중 오류가 발생했습니다. 다시 시도해주세요.');
//       }
//     }
//   };

//   // 초대코드 생성 함수
//   const generateInviteCode = (): string => {
//     const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
//     let result = '';
//     for (let i = 0; i < 8; i++) {
//       result += characters.charAt(
//         Math.floor(Math.random() * characters.length),
//       );
//     }
//     return result;
//   };

//   // 새 초대코드 생성
//   const handleGenerateCode = () => {
//     const newCode = generateInviteCode();
//     setGeneratedCode(newCode);
//     setCopySuccess(false);
//   };

//   // 클립보드에 복사
//   const handleCopyCode = async () => {
//     if (generatedCode) {
//       try {
//         await navigator.clipboard.writeText(generatedCode);
//         setCopySuccess(true);
//         setTimeout(() => setCopySuccess(false), 2000);
//       } catch (err) {
//         console.error('복사 실패:', err);
//       }
//     }
//   };

//   return (
//     <div className="w-full">
//       <div className="space-y-6">
//         <div>
//           <p className="text-center text-sm text-gray-600">
//             이미 계정이 있으신가요?{' '}
//             <button
//               type="button"
//               onClick={onLoginClick}
//               className="underline cursor-pointer"
//             >
//               로그인하기
//             </button>
//           </p>
//           {/* 글로벌 에러(서버 응답 등) */}
//           {globalError && (
//             <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
//               {globalError}
//             </div>
//           )}
//         </div>

//         <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
//           <div className="space-y-4">
//             {/* 이메일 */}
//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 이메일
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Mail className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.email ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
//                   placeholder="이메일을 입력하세요"
//                 />
//               </div>
//               {formErrors.email && (
//                 <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
//               )}
//             </div>

//             {/* 비밀번호 */}
//             <div>
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 비밀번호
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Lock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   autoComplete="new-password"
//                   required
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.password ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
//                   placeholder="비밀번호를 입력하세요"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                   onClick={() => setShowPassword(!showPassword)}
//                   aria-label={
//                     showPassword ? '비밀번호 숨기기' : '비밀번호 보기'
//                   }
//                 >
//                   {showPassword ? (
//                     <EyeOff className="h-5 w-5 text-gray-400" />
//                   ) : (
//                     <Eye className="h-5 w-5 text-gray-400" />
//                   )}
//                 </button>
//               </div>
//               {formErrors.password && (
//                 <p className="mt-1 text-sm text-red-600">
//                   {formErrors.password}
//                 </p>
//               )}
//             </div>

//             {/* 비밀번호 확인 */}
//             <div>
//               <label
//                 htmlFor="confirmPassword"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 비밀번호 확인
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Lock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   autoComplete="new-password"
//                   required
//                   value={formData.confirmPassword}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.confirmPassword
//                       ? 'border-red-300'
//                       : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
//                   placeholder="비밀번호를 다시 입력하세요"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   aria-label={
//                     showConfirmPassword
//                       ? '비밀번호 확인 숨기기'
//                       : '비밀번호 확인 보기'
//                   }
//                 >
//                   {showConfirmPassword ? (
//                     <EyeOff className="h-5 w-5 text-gray-400" />
//                   ) : (
//                     <Eye className="h-5 w-5 text-gray-400" />
//                   )}
//                 </button>
//               </div>
//               {formErrors.confirmPassword && (
//                 <p className="mt-1 text-sm text-red-600">
//                   {formErrors.confirmPassword}
//                 </p>
//               )}
//             </div>

//             {/* 이름 */}
//             <div>
//               <label
//                 htmlFor="name"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 이름
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <User className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   autoComplete="name"
//                   required
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.name ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
//                   placeholder="이름을 입력하세요"
//                 />
//               </div>
//               {formErrors.name && (
//                 <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
//               )}
//             </div>

//             {/* 초대코드 섹션 */}
//             <div className="space-y-4">
//               {/* 초대코드 입력 */}
//               <div>
//                 <label
//                   htmlFor="inviteCode"
//                   className="block text-sm font-medium text-gray-700"
//                 >
//                   초대코드 입력 (선택사항)
//                 </label>
//                 <div className="mt-1 relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <Key className="h-5 w-5 text-gray-400" />
//                   </div>
//                   <input
//                     id="inviteCode"
//                     name="inviteCode"
//                     type="text"
//                     value={formData.inviteCode}
//                     onChange={handleInputChange}
//                     className={`appearance-none relative block w-full px-10 py-2 border ${
//                       formErrors.inviteCode
//                         ? 'border-red-300'
//                         : 'border-gray-300'
//                     } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
//                     placeholder="다른 사람의 초대코드를 입력하세요"
//                   />
//                 </div>
//                 {formErrors.inviteCode && (
//                   <p className="mt-1 text-sm text-red-600">
//                     {formErrors.inviteCode}
//                   </p>
//                 )}
//               </div>

//               {/* 구분선 */}
//               <div className="flex items-center">
//                 <div className="flex-1 border-t border-gray-300"></div>
//                 <span className="px-3 text-sm text-gray-500">또는</span>
//                 <div className="flex-1 border-t border-gray-300"></div>
//               </div>

//               {/* 초대코드 생성 */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   내 초대코드 생성
//                 </label>
//                 <div className="flex gap-2">
//                   <button
//                     type="button"
//                     onClick={handleGenerateCode}
//                     className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                   >
//                     <RefreshCw className="h-4 w-4" />
//                     코드 생성
//                   </button>
//                 </div>

//                 {generatedCode && (
//                   <div className="mt-3 p-3 bg-gray-50 rounded-md">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="text-sm text-gray-600 mb-1">
//                           생성된 초대코드:
//                         </p>
//                         <p className="text-lg font-mono font-bold text-gray-900">
//                           {generatedCode}
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={handleCopyCode}
//                         className={`flex items-center gap-1 px-3 py-1 rounded text-sm ${
//                           copySuccess
//                             ? 'bg-green-100 text-green-700'
//                             : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                         }`}
//                       >
//                         <Copy className="h-4 w-4" />
//                         {copySuccess ? '복사됨!' : '복사'}
//                       </button>
//                     </div>
//                     <p className="text-xs text-gray-500 mt-2">
//                       이 코드를 다른 사람에게 공유하여 초대할 수 있습니다.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* 약관 동의 */}
//             <div className="space-y-2">
//               <CheckRow
//                 id="agreeToTerms"
//                 label={
//                   <>
//                     <span className="text-red-500">*</span> 이용약관에
//                     동의합니다
//                   </>
//                 }
//                 checked={formData.agreeToTerms}
//                 onChange={handleInputChange}
//                 error={formErrors.agreeToTerms}
//               />
//               <CheckRow
//                 id="agreeToPrivacy"
//                 label={
//                   <>
//                     <span className="text-red-500">*</span> 개인정보 처리방침에
//                     동의합니다
//                   </>
//                 }
//                 checked={formData.agreeToPrivacy}
//                 onChange={handleInputChange}
//                 error={formErrors.agreeToPrivacy}
//               />
//               <CheckRow
//                 id="agreeToMarketing"
//                 label={<>마케팅 정보 수신에 동의합니다 (선택)</>}
//                 checked={formData.agreeToMarketing}
//                 onChange={handleInputChange}
//               />
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               disabled={submitting}
//               className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
//                 submitting
//                   ? 'bg-gray-400 cursor-not-allowed'
//                   : 'bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500'
//               }`}
//             >
//               {submitting ? '가입 중...' : '회원가입'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// interface CheckRowProps {
//   id: string;
//   label: React.ReactNode;
//   checked: boolean;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   error?: string;
// }

// function CheckRow({ id, label, checked, onChange, error }: CheckRowProps) {
//   return (
//     <div>
//       <div className="flex items-center">
//         <input
//           id={id}
//           name={id}
//           type="checkbox"
//           checked={checked}
//           onChange={onChange}
//           className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
//         />
//         <label htmlFor={id} className="ml-2 block text-sm text-gray-900">
//           {label}
//         </label>
//       </div>
//       {error && <p className="text-sm text-red-600">{error}</p>}
//     </div>
//   );
// }

// export default SignupForm;

// import React, { useState, useEffect } from 'react';
// import { Eye, EyeOff, User, Mail, Lock, Key } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { signup } from '../../api/authService';
// import { getTheme, getChecklistData } from '../../utils/checklistStorage';
// import type { SignupPayload, SignupResponse } from '../../types/auth';

// // 뷰 전용 폼 타입
// interface SignupFormView {
//   agreeToMarketing: boolean;
//   agreeToPrivacy: boolean;
//   agreeToTerms: boolean;
//   email: string;
//   password: string;
//   confirmPassword: string;
//   name: string;
//   inviteCode: string;
// }

// /** 필드별 에러 로컬 관리 */
// type FormErrors = Partial<Record<keyof SignupFormView, string>>;

// interface SignupFormProps {
//   defaultEmail?: string;
//   onSuccess?: (userData: SignupResponse['data']) => void;
//   onLoginClick?: () => void;
// }

// const SignupForm: React.FC<SignupFormProps> = ({
//   defaultEmail,
//   onSuccess,
//   onLoginClick,
// }) => {
//   const navigate = useNavigate();
//   const [submitting, setSubmitting] = useState(false);
//   const [globalError, setGlobalError] = useState<string | null>(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [formData, setFormData] = useState<SignupFormView>({
//     email: defaultEmail ?? '',
//     password: '',
//     confirmPassword: '',
//     name: '',
//     inviteCode: '',
//     agreeToMarketing: false,
//     agreeToPrivacy: false,
//     agreeToTerms: false,
//   });

//   const [formErrors, setFormErrors] = useState<FormErrors>({});

//   // 저장된 테마/카테고리 데이터 확인
//   useEffect(() => {
//     const savedTheme = getTheme();
//     const savedChecklist = getChecklistData();
    
//     console.log('저장된 테마:', savedTheme);
//     console.log('저장된 카테고리:', savedChecklist);
    
//     // 카테고리 데이터가 없으면 경고
//     if (!savedChecklist || savedChecklist.selectedCategories.length === 0) {
//       setGlobalError('카테고리 선택 정보가 만료되었습니다. 다시 선택해주세요.');
//     }
//   }, []);

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const { name, value, type, checked } = e.target;
    
//     setFormData((prev) => ({ 
//       ...prev, 
//       [name]: type === 'checkbox' ? checked : value 
//     }));
    
//     // 변경 시 해당 필드 에러는 즉시 지워줌
//     setFormErrors((prev) => ({ ...prev, [name]: undefined }));
//     setGlobalError(null);
//   };

//   // 간단한 클라이언트 검증
//   const validate = (): boolean => {
//     const next: FormErrors = {};

//     // 이메일 검증
//     if (!formData.email) {
//       next.email = '이메일을 입력하세요.';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       next.email = '올바른 이메일 형식을 입력하세요.';
//     }

//     // 비밀번호 검증
//     if (!formData.password) {
//       next.password = '비밀번호를 입력하세요.';
//     } else if (formData.password.length < 8) {
//       next.password = '비밀번호는 8자 이상이어야 해요.';
//     }

//     // 비밀번호 확인 검증
//     if (!formData.confirmPassword) {
//       next.confirmPassword = '비밀번호를 한번 더 입력하세요.';
//     } else if (
//       formData.password &&
//       formData.password !== formData.confirmPassword
//     ) {
//       next.confirmPassword = '비밀번호가 일치하지 않습니다.';
//     }

//     // 이름 검증
//     if (!formData.name.trim()) {
//       next.name = '이름을 입력하세요.';
//     }

//     // 필수 약관 동의 검증
//     if (!formData.agreeToTerms) {
//       next.agreeToTerms = '이용약관에 동의해주세요.';
//     }

//     if (!formData.agreeToPrivacy) {
//       next.agreeToPrivacy = '개인정보 처리방침에 동의해주세요.';
//     }

//     setFormErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   // 자동 로그인 처리 함수
//   const handleAutoLogin = async () => {
//     try {
//       // Mock 토큰 생성 및 저장 (실제 환경에서는 로그인 API 호출)
//       const mockToken = `mock_token_${Date.now()}`;
//       const userData = {
//         id: Math.floor(Math.random() * 1000),
//         email: formData.email,
//         name: formData.name
//       };
      
//       // 토큰과 사용자 정보 저장
//       localStorage.setItem('authToken', mockToken);
//       localStorage.setItem('user', JSON.stringify(userData));
      
//       console.log('자동 로그인 완료:', userData);
      
//       // 성공 콜백 호출
//       onSuccess?.(userData);
      
//       // 홈으로 자동 이동
//       navigate('/home');
      
//     } catch (error) {
//       console.error('자동 로그인 실패:', error);
//       // 자동 로그인 실패 시 수동 로그인 페이지로
//       alert('회원가입이 완료되었습니다. 로그인해주세요.');
//       navigate('/login');
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setSubmitting(true);
//     setGlobalError(null);

//     try {
//       // 로컬 스토리지에서 카테고리 데이터 가져오기
//       const savedChecklist = getChecklistData();
      
//       // API 페이로드 구성
//       const payload: SignupPayload = {
//         email: formData.email,
//         password: formData.password,
//         name: formData.name,
//         inviteCode: formData.inviteCode || undefined,
//         selectedCategories: savedChecklist?.selectedCategories || [],
//       };

//       const result = await signup(payload);
      
//       console.log('회원가입 성공:', result);
      
//       // 회원가입 성공 후 자동 로그인 처리
//       await handleAutoLogin();
      
//     } catch (error) {
//       console.error('Signup error:', error);
//       if (error instanceof Error) {
//         setGlobalError(error.message);
//       } else {
//         setGlobalError('회원가입 중 오류가 발생했습니다. 다시 시도해주세요.');
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="w-full">
//       <div className="space-y-6">
//         <div>
//           <p className="text-center text-sm text-gray-600">
//             이미 계정이 있으신가요?{' '}
//             <button
//               type="button"
//               onClick={onLoginClick ?? (() => navigate('/login'))}
//               className="font-medium text-pink-600 hover:text-pink-500"
//             >
//               로그인하기
//             </button>
//           </p>

//           {/* 글로벌 에러(서버 응답 등) */}
//           {globalError && (
//             <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
//               {globalError}
//             </div>
//           )}
//         </div>

//         <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
//           <div className="space-y-4">
//             {/* 이메일 */}
//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 이메일
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Mail className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.email ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
//                   placeholder="이메일을 입력하세요"
//                 />
//               </div>
//               {formErrors.email && (
//                 <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
//               )}
//             </div>

//             {/* 비밀번호 */}
//             <div>
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 비밀번호
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Lock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   autoComplete="new-password"
//                   required
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.password ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
//                   placeholder="비밀번호를 입력하세요"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                   onClick={() => setShowPassword(!showPassword)}
//                   aria-label={
//                     showPassword ? '비밀번호 숨기기' : '비밀번호 보기'
//                   }
//                 >
//                   {showPassword ? (
//                     <EyeOff className="h-5 w-5 text-gray-400" />
//                   ) : (
//                     <Eye className="h-5 w-5 text-gray-400" />
//                   )}
//                 </button>
//               </div>
//               {formErrors.password && (
//                 <p className="mt-1 text-sm text-red-600">
//                   {formErrors.password}
//                 </p>
//               )}
//             </div>

//             {/* 비밀번호 확인 */}
//             <div>
//               <label
//                 htmlFor="confirmPassword"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 비밀번호 확인
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Lock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   autoComplete="new-password"
//                   required
//                   value={formData.confirmPassword}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.confirmPassword
//                       ? 'border-red-300'
//                       : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
//                   placeholder="비밀번호를 다시 입력하세요"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   aria-label={
//                     showConfirmPassword
//                       ? '비밀번호 확인 숨기기'
//                       : '비밀번호 확인 보기'
//                   }
//                 >
//                   {showConfirmPassword ? (
//                     <EyeOff className="h-5 w-5 text-gray-400" />
//                   ) : (
//                     <Eye className="h-5 w-5 text-gray-400" />
//                   )}
//                 </button>
//               </div>
//               {formErrors.confirmPassword && (
//                 <p className="mt-1 text-sm text-red-600">
//                   {formErrors.confirmPassword}
//                 </p>
//               )}
//             </div>

//             {/* 이름 */}
//             <div>
//               <label
//                 htmlFor="name"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 이름
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <User className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   autoComplete="name"
//                   required
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.name ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
//                   placeholder="이름을 입력하세요"
//                 />
//               </div>
//               {formErrors.name && (
//                 <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
//               )}
//             </div>

//             {/* 초대코드 입력 (선택사항) */}
//             <div>
//               <label
//                 htmlFor="inviteCode"
//                 className="block text-sm font-medium text-gray-700"
//               >
//                 초대코드 (선택사항)
//               </label>
//               <div className="mt-1 relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Key className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="inviteCode"
//                   name="inviteCode"
//                   type="text"
//                   value={formData.inviteCode}
//                   onChange={handleInputChange}
//                   className={`appearance-none relative block w-full px-10 py-2 border ${
//                     formErrors.inviteCode ? 'border-red-300' : 'border-gray-300'
//                   } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
//                   placeholder="파트너의 초대코드를 입력하세요 (선택사항)"
//                 />
//               </div>
//               {formErrors.inviteCode && (
//                 <p className="mt-1 text-sm text-red-600">{formErrors.inviteCode}</p>
//               )}
//               <p className="mt-1 text-xs text-gray-500">
//                 초대코드가 있으면 입력하세요. 없으면 가입 후 파트너를 초대할 수 있습니다.
//               </p>
//             </div>
//           </div>

//           {/* 약관 동의 */}
//           <div className="space-y-2">
//             <CheckRow
//               id="agreeToTerms"
//               label={
//                 <>
//                   <span className="text-red-500">*</span> 이용약관에
//                   동의합니다
//                 </>
//               }
//               checked={formData.agreeToTerms}
//               onChange={handleInputChange}
//               error={formErrors.agreeToTerms}
//             />
//             <CheckRow
//               id="agreeToPrivacy"
//               label={
//                 <>
//                   <span className="text-red-500">*</span> 개인정보 처리방침에
//                   동의합니다
//                 </>
//               }
//               checked={formData.agreeToPrivacy}
//               onChange={handleInputChange}
//               error={formErrors.agreeToPrivacy}
//             />
//             <CheckRow
//               id="agreeToMarketing"
//               label={<>마케팅 정보 수신에 동의합니다 (선택)</>}
//               checked={formData.agreeToMarketing}
//               onChange={handleInputChange}
//             />
//           </div>

//           <div>
//             <button
//               type="submit"
//               disabled={submitting}
//               className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
//                 submitting
//                   ? 'bg-gray-400 cursor-not-allowed'
//                   : 'bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500'
//               }`}
//             >
//               {submitting ? '가입 중...' : '회원가입'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// interface CheckRowProps {
//   id: string;
//   label: React.ReactNode;
//   checked: boolean;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   error?: string;
// }

// function CheckRow({ id, label, checked, onChange, error }: CheckRowProps) {
//   return (
//     <div>
//       <div className="flex items-center">
//         <input
//           id={id}
//           name={id}
//           type="checkbox"
//           checked={checked}
//           onChange={onChange}
//           className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
//         />
//         <label htmlFor={id} className="ml-2 block text-sm text-gray-900">
//           {label}
//         </label>
//       </div>
//       {error && <p className="text-sm text-red-600">{error}</p>}
//     </div>
//   );
// }

// export default SignupForm;

import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, User, Mail, Lock, Key, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../../api/authService';
import { getTheme, getChecklistData } from '../../utils/checklistStorage';
import type { SignupPayload, SignupResponse } from '../../types/auth';

// 뷰 전용 폼 타입
interface SignupFormView {
  agreeToMarketing: boolean;
  agreeToPrivacy: boolean;
  agreeToTerms: boolean;
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  inviteCode: string;
}

/** 필드별 에러 로컬 관리 */
type FormErrors = Partial<Record<keyof SignupFormView, string>>;

interface SignupFormProps {
  defaultEmail?: string;
  onSuccess?: (userData: SignupResponse['data']) => void;
  onLoginClick?: () => void;
}

const SignupForm: React.FC<SignupFormProps> = ({
  defaultEmail,
  onSuccess,
  onLoginClick,
}) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isChecklistMissing, setIsChecklistMissing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 엔트리 애니메이션 트리거
  const [enter, setEnter] = useState(false);

  const [formData, setFormData] = useState<SignupFormView>({
    email: defaultEmail ?? '',
    password: '',
    confirmPassword: '',
    name: '',
    inviteCode: '',
    agreeToMarketing: false,
    agreeToPrivacy: false,
    agreeToTerms: false,
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});

  // 저장된 테마/카테고리 데이터 확인
  useEffect(() => {
    const savedTheme = getTheme();
    const savedChecklist = getChecklistData();
    console.log('저장된 테마:', savedTheme);
    console.log('저장된 카테고리:', savedChecklist);
    const missing =
      !savedChecklist ||
      !Array.isArray(savedChecklist.selectedCategories) ||
      savedChecklist.selectedCategories.length === 0;
    setIsChecklistMissing(missing);
  }, []);

  // 첫 마운트 시 한 프레임 뒤에 표시 상태로 전환 → 트랜지션 트리거
  useEffect(() => {
    const id = requestAnimationFrame(() => setEnter(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // 변경 시 해당 필드 에러는 즉시 지워줌
    setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    setGlobalError(null);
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
    } else if (
      formData.password &&
      formData.password !== formData.confirmPassword
    ) {
      next.confirmPassword = '비밀번호가 일치하지 않습니다.';
    }

    // 이름 검증
    if (!formData.name.trim()) {
      next.name = '이름을 입력하세요.';
    }

    // 필수 약관 동의 검증
    if (!formData.agreeToTerms) {
      next.agreeToTerms = '이용약관에 동의해주세요.';
    }

    if (!formData.agreeToPrivacy) {
      next.agreeToPrivacy = '개인정보 처리방침에 동의해주세요.';
    }

    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setGlobalError(null);

    try {
      // 로컬 스토리지에서 카테고리 데이터 가져오기
      const savedChecklist = getChecklistData();

      // API 페이로드 구성
      const payload: SignupPayload = {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        inviteCode: formData.inviteCode || undefined,
        selectedCategories: savedChecklist?.selectedCategories || [],
      };

      console.log('회원가입 요청 시작:', payload);
      const result = await signup(payload);

      console.log('회원가입 성공:', result);
      
      // 성공 콜백 호출
      onSuccess?.(result.data);
      
      // 회원가입 성공 알림
      alert('회원가입이 완료되었습니다! 로그인해주세요.');
      
      // 로그인 페이지로 이동
      if (onLoginClick) {
        onLoginClick();
      } else {
        navigate('/login');
      }
      
    } catch (error) {
      console.error('회원가입 에러:', error);
      if (error instanceof Error) {
        setGlobalError(error.message);
      } else {
        setGlobalError('회원가입 중 오류가 발생했습니다. 다시 시도해주세요.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={
        `w-full transform transition-all duration-500 ease-out
         ${enter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
         motion-reduce:transition-none motion-reduce:transform-none`
      }
    >
      <div className="space-y-6">
        <div>
          <p className="text-center text-sm text-gray-600">
            이미 계정이 있으신가요?{' '}
            <button
              type="button"
              onClick={onLoginClick ?? (() => navigate('/login'))}
              className="font-medium text-pink-600 hover:text-pink-500"
            >
              로그인하기
            </button>
          </p>

          {/* 카테고리 안내 배너 (비차단) */}
          {isChecklistMissing && (
            <div className="mt-4 flex gap-3 rounded-md bg-amber-50 p-3 text-sm text-amber-800">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <div>
                <b>카테고리 선택이 필요해요.</b>
                <div className="mt-0.5">
                  회원가입은 바로 진행할 수 있지만, 맞춤 추천을 위해{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/checklist')}
                    className="underline decoration-amber-600 hover:text-amber-900"
                  >
                    카테고리를 먼저 선택
                  </button>
                  하는 편이 좋아요.
                </div>
              </div>
            </div>
          )}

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
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                이메일
              </label>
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
              {formErrors.email && (
                <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
              )}
            </div>

            {/* 비밀번호 */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                비밀번호
              </label>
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
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {formErrors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {formErrors.password}
                </p>
              )}
            </div>

            {/* 비밀번호 확인 */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700"
              >
                비밀번호 확인
              </label>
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
                    formErrors.confirmPassword
                      ? 'border-red-300'
                      : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm pr-10`}
                  placeholder="비밀번호를 다시 입력하세요"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? '비밀번호 확인 숨기기'
                      : '비밀번호 확인 보기'
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {formErrors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">
                  {formErrors.confirmPassword}
                </p>
              )}
            </div>

            {/* 이름 */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                이름
              </label>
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
              {formErrors.name && (
                <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
              )}
            </div>

            {/* 초대코드 입력 (선택사항) */}
            <div>
              <label
                htmlFor="inviteCode"
                className="block text-sm font-medium text-gray-700"
              >
                초대코드 (선택사항)
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Key className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="inviteCode"
                  name="inviteCode"
                  type="text"
                  value={formData.inviteCode}
                  onChange={handleInputChange}
                  className={`appearance-none relative block w-full px-10 py-2 border ${
                    formErrors.inviteCode ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm`}
                  placeholder="파트너의 초대코드를 입력하세요 (선택사항)"
                />
              </div>
              {formErrors.inviteCode && (
                <p className="mt-1 text-sm text-red-600">
                  {formErrors.inviteCode}
                </p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                초대코드가 있으면 입력하세요. 없으면 가입 후 파트너를 초대할 수
                있습니다.
              </p>
            </div>
          </div>

          {/* 약관 동의 */}
          <div className="space-y-2">
            <CheckRow
              id="agreeToTerms"
              label={
                <>
                  <span className="text-red-500">*</span> 이용약관에 동의합니다
                </>
              }
              checked={formData.agreeToTerms}
              onChange={handleInputChange}
              error={formErrors.agreeToTerms}
            />
            <CheckRow
              id="agreeToPrivacy"
              label={
                <>
                  <span className="text-red-500">*</span> 개인정보 처리방침에
                  동의합니다
                </>
              }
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
        <label htmlFor={id} className="ml-2 block text-sm text-gray-900">
          {label}
        </label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default SignupForm;