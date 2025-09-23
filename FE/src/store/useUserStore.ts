// // stores/useUserStore.ts
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// // API 명세서에 맞춘 User 테이블 구조
// interface User {
//   id: number;
//   email: string;
//   name: string;
//   selectedCategories?: number[];
//   coupleId?: number;
//   inviteCode?: string;
// }

// interface SignupInput {
//   email: string;
//   password: string;
//   name: string;
//   inviteCode?: string;
//   selectedCategories?: number[];
// }

// interface SignupResponse {
//   message: string;
//   data: {
//     id: number;
//     email: string;
//     name: string;
//     inviteCode?: string;
//   };
// }

// interface ApiError {
//   status: string;
//   code: string;
//   message: string;
//   result: null;
// }

// // Theme는 별도로 관리 (로컬 저장용)
// type Theme = 'bright_day' | 'dark_night' | 'outdoor_wedding';

// interface UserStore {
//   // 사용자 상태
//   isLoggedIn: boolean;
//   user: User | null;
//   isLoading: boolean;
//   error: string | null;

//   // 테마 상태 (로컬 저장용)
//   theme: Theme;

//   // 액션들
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   signup: (userData: SignupInput) => Promise<boolean>;
//   updateProfile: (userData: Partial<User>) => Promise<boolean>;
//   setTheme: (theme: Theme) => void;
//   clearError: () => void;
// }

// export const useUserStore = create<UserStore>()(
//   persist(
//     (set, get) => ({
//       // 초기 상태
//       isLoggedIn: false,
//       user: null,
//       isLoading: false,
//       error: null,
//       theme: 'bright_day', // 기본 테마

//       // 로그인
//       login: async (email: string, password: string) => {
//         set({ isLoading: true, error: null });
        
//         try {
//           // 실제 API 호출 (현재는 Mock)
//           // const response = await api.login({ email, password });
          
//           // Mock 데이터 - 실제로는 서버에서 받아올 데이터
//           if (email === 'user@example.com' && password === 'password123') {
//             const userData: User = {
//               id: 1,
//               email: email,
//               name: '홍길동',
//               selectedCategories: [1, 2, 3],
//               coupleId: 1,
//               inviteCode: 'ABC123'
//             };

//             set({ 
//               user: userData, 
//               isLoggedIn: true, 
//               isLoading: false,
//               error: null 
//             });
//             return true;
//           } else {
//             throw new Error('이메일 또는 비밀번호가 올바르지 않습니다.');
//           }
//         } catch (error) {
//           set({ 
//             isLoading: false, 
//             error: error instanceof Error ? error.message : '로그인에 실패했습니다.' 
//           });
//           return false;
//         }
//       },

//       // 로그아웃
//       logout: () => {
//         set({ 
//           user: null, 
//           isLoggedIn: false, 
//           error: null 
//           // theme는 로그아웃해도 유지 (사용자 설정)
//         });
//       },

//       // 회원가입
//       signup: async (userData: SignupInput) => {
//         set({ isLoading: true, error: null });
        
//         try {
//           // 실제 API 호출
//           const response = await fetch('http://localhost:8080/api/users/signup', {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(userData),
//           });

//           if (!response.ok) {
//             const errorData: ApiError = await response.json();
//             throw new Error(errorData.message);
//           }

//           const signupResponse: SignupResponse = await response.json();
          
//           const newUser: User = {
//             id: signupResponse.data.id,
//             email: signupResponse.data.email,
//             name: signupResponse.data.name,
//             selectedCategories: userData.selectedCategories,
//             inviteCode: signupResponse.data.inviteCode,
//           };

//           set({ 
//             user: newUser, 
//             isLoggedIn: true, 
//             isLoading: false,
//             error: null 
//           });
//           return true;
//         } catch (error) {
//           set({ 
//             isLoading: false, 
//             error: error instanceof Error ? error.message : '회원가입에 실패했습니다.' 
//           });
//           return false;
//         }
//       },

//       // 프로필 업데이트
//       updateProfile: async (userData: Partial<User>) => {
//         const currentUser = get().user;
//         if (!currentUser) return false;

//         set({ isLoading: true, error: null });
        
//         try {
//           // 실제 API 호출
//           // const response = await api.updateProfile(userData);
          
//           const updatedUser = { ...currentUser, ...userData };
//           set({ 
//             user: updatedUser, 
//             isLoading: false,
//             error: null 
//           });
//           return true;
//         } catch (error) {
//           set({ 
//             isLoading: false, 
//             error: error instanceof Error ? error.message : '프로필 업데이트에 실패했습니다.' 
//           });
//           return false;
//         }
//       },

//       // 테마 설정
//       setTheme: (theme: Theme) => {
//         set({ theme });
//       },

//       // 에러 초기화
//       clearError: () => {
//         set({ error: null });
//       },
//     }),
//     {
//       name: 'user-storage', // localStorage 키
//       // 민감한 정보는 저장하지 않도록 부분적으로만 persist
//       partialize: (state) => ({
//         isLoggedIn: state.isLoggedIn,
//         user: state.user,
//         theme: state.theme, // 테마도 저장
//       }),
//     }
//   )
// );

// // 편의 함수들 (선택사항)
// export const useUser = () => useUserStore((state) => state.user);
// export const useIsLoggedIn = () => useUserStore((state) => state.isLoggedIn);
// export const useTheme = () => useUserStore((state) => state.theme);
// export const useUserActions = () => useUserStore((state) => ({
//   login: state.login,
//   logout: state.logout,
//   signup: state.signup,
//   updateProfile: state.updateProfile,
//   setTheme: state.setTheme,
//   clearError: state.clearError,
// }));


// // stores/useUserStore.ts
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';
// import { login as loginAPI, signup as signupAPI } from '../api/authService';

// // API 명세서에 맞춘 User 테이블 구조
// interface User {
//   id: number;
//   email: string;
//   name: string;
//   selectedCategories?: number[];
//   coupleId?: number;
//   inviteCode?: string;
// }

// interface SignupInput {
//   email: string;
//   password: string;
//   name: string;
//   inviteCode?: string;
//   selectedCategories?: number[];
// }

// // Theme는 별도로 관리 (로컬 저장용)
// type Theme = 'bright_day' | 'dark_night' | 'outdoor_wedding';

// interface UserStore {
//   // 사용자 상태
//   isLoggedIn: boolean;
//   user: User | null;
//   isLoading: boolean;
//   error: string | null;
//   token: string | null;

//   // 테마 상태 (로컬 저장용)
//   theme: Theme;

//   // 액션들
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   signup: (userData: SignupInput) => Promise<boolean>;
//   updateProfile: (userData: Partial<User>) => Promise<boolean>;
//   setTheme: (theme: Theme) => void;
//   clearError: () => void;
// }

// export const useUserStore = create<UserStore>()(
//   persist(
//     (set, get) => ({
//       // 초기 상태
//       isLoggedIn: false,
//       user: null,
//       isLoading: false,
//       error: null,
//       token: null,
//       theme: 'bright_day', // 기본 테마

//       // 로그인 - 실제 API 호출
//       login: async (email: string, password: string) => {
//         set({ isLoading: true, error: null });
        
//         try {
//           const response = await loginAPI({ email, password });
          
//           const userData: User = {
//             id: response.data.id,
//             email: response.data.email,
//             name: response.data.name,
//           };

//           // 토큰과 사용자 정보 저장
//           set({ 
//             user: userData, 
//             token: response.data.token,
//             isLoggedIn: true, 
//             isLoading: false,
//             error: null 
//           });

//           // localStorage에도 토큰 저장 (API 요청시 사용)
//           localStorage.setItem('authToken', response.data.token);
          
//           return true;
//         } catch (error) {
//           console.error('로그인 에러:', error);
//           set({ 
//             isLoading: false, 
//             error: error instanceof Error ? error.message : '로그인에 실패했습니다.' 
//           });
//           return false;
//         }
//       },

//       // 로그아웃
//       logout: () => {
//         // localStorage에서 토큰 제거
//         localStorage.removeItem('authToken');
        
//         set({ 
//           user: null, 
//           token: null,
//           isLoggedIn: false, 
//           error: null 
//           // theme는 로그아웃해도 유지 (사용자 설정)
//         });
//       },

//       // 회원가입 - 실제 API 호출
//       signup: async (userData: SignupInput) => {
//         set({ isLoading: true, error: null });
        
//         try {
//           const response = await signupAPI(userData);
          
//           const newUser: User = {
//             id: response.data.id,
//             email: response.data.email,
//             name: response.data.name,
//             selectedCategories: userData.selectedCategories,
//           };

//           // 회원가입 성공 시 자동 로그인은 하지 않음
//           // 백엔드에서 토큰을 주지 않을 수 있으므로
//           set({ 
//             isLoading: false,
//             error: null 
//           });
          
//           return true;
//         } catch (error) {
//           console.error('회원가입 에러:', error);
//           set({ 
//             isLoading: false, 
//             error: error instanceof Error ? error.message : '회원가입에 실패했습니다.' 
//           });
//           return false;
//         }
//       },

//       // 프로필 업데이트
//       updateProfile: async (userData: Partial<User>) => {
//         const currentUser = get().user;
//         const token = get().token;
        
//         if (!currentUser || !token) return false;

//         set({ isLoading: true, error: null });
        
//         try {
//           // 실제 API 호출 (추후 구현)
//           // const response = await updateProfileAPI(userData, token);
          
//           const updatedUser = { ...currentUser, ...userData };
//           set({ 
//             user: updatedUser, 
//             isLoading: false,
//             error: null 
//           });
//           return true;
//         } catch (error) {
//           set({ 
//             isLoading: false, 
//             error: error instanceof Error ? error.message : '프로필 업데이트에 실패했습니다.' 
//           });
//           return false;
//         }
//       },

//       // 테마 설정
//       setTheme: (theme: Theme) => {
//         set({ theme });
//       },

//       // 에러 초기화
//       clearError: () => {
//         set({ error: null });
//       },
//     }),
//     {
//       name: 'user-storage', // localStorage 키
//       // 민감한 정보는 저장하지 않도록 부분적으로만 persist
//       partialize: (state) => ({
//         isLoggedIn: state.isLoggedIn,
//         user: state.user,
//         token: state.token, // 토큰도 저장
//         theme: state.theme,
//       }),
//     }
//   )
// );

// // 편의 함수들
// export const useUser = () => useUserStore((state) => state.user);
// export const useIsLoggedIn = () => useUserStore((state) => state.isLoggedIn);
// export const useTheme = () => useUserStore((state) => state.theme);
// export const useUserActions = () => useUserStore((state) => ({
//   login: state.login,
//   logout: state.logout,
//   signup: state.signup,
//   updateProfile: state.updateProfile,
//   setTheme: state.setTheme,
//   clearError: state.clearError,
// }));

// stores/useUserStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { login as loginAPI, signup as signupAPI } from '../api/authService';
import type { SignupPayload } from '../types/auth';

// API 명세서에 맞춘 User 테이블 구조
interface User {
  id: number;
  email: string;
  name: string;
  selectedCategories?: number[];
  coupleId?: number;
  inviteCode?: string;
}

// Theme는 별도로 관리 (로컬 저장용)
type Theme = 'bright_day' | 'dark_night' | 'outdoor_wedding';

interface UserStore {
  // 사용자 상태
  isLoggedIn: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  token: string | null;

  // 테마 상태 (로컬 저장용)
  theme: Theme;

  // 액션들
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (userData: SignupPayload) => Promise<boolean>;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
  setTheme: (theme: Theme) => void;
  clearError: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      // 초기 상태
      isLoggedIn: false,
      user: null,
      isLoading: false,
      error: null,
      token: null,
      theme: 'bright_day', // 기본 테마

      // 로그인 - 실제 API 호출
      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await loginAPI({ email, password });
          
          const userData: User = {
            id: Date.now(), // 임시 ID (서버에서 id를 주지 않으므로)
            email: response.data.result.email,
            name: email.split('@')[0], // 이메일에서 이름 추출 (임시)
            coupleId: response.data.result.coupleId,
          };

          // 사용자 정보 저장 (토큰은 서버에서 주지 않으므로 제외)
          set({ 
            user: userData, 
            token: null, // 서버에서 토큰을 주지 않음
            isLoggedIn: true, 
            isLoading: false,
            error: null 
          });
          
          return true;
        } catch (error) {
          console.error('로그인 에러:', error);
          set({ 
            isLoading: false, 
            error: error instanceof Error ? error.message : '로그인에 실패했습니다.' 
          });
          return false;
        }
      },

      // 로그아웃
      logout: () => {
        // localStorage에서 토큰 제거
        localStorage.removeItem('authToken');
        
        set({ 
          user: null, 
          token: null,
          isLoggedIn: false, 
          error: null 
          // theme는 로그아웃해도 유지 (사용자 설정)
        });
      },

      // 회원가입 - 실제 API 호출
      signup: async (userData: SignupPayload) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await signupAPI(userData);
          
          // 회원가입 성공 시 자동 로그인은 하지 않음
          // 백엔드에서 토큰을 주지 않을 수 있으므로
          set({ 
            isLoading: false,
            error: null 
          });
          
          return true;
        } catch (error) {
          console.error('회원가입 에러:', error);
          set({ 
            isLoading: false, 
            error: error instanceof Error ? error.message : '회원가입에 실패했습니다.' 
          });
          return false;
        }
      },

      // 프로필 업데이트
      updateProfile: async (userData: Partial<User>) => {
        const currentUser = get().user;
        const token = get().token;
        
        if (!currentUser || !token) return false;

        set({ isLoading: true, error: null });
        
        try {
          // 실제 API 호출 (추후 구현)
          // const response = await updateProfileAPI(userData, token);
          
          const updatedUser = { ...currentUser, ...userData };
          set({ 
            user: updatedUser, 
            isLoading: false,
            error: null 
          });
          return true;
        } catch (error) {
          set({ 
            isLoading: false, 
            error: error instanceof Error ? error.message : '프로필 업데이트에 실패했습니다.' 
          });
          return false;
        }
      },

      // 테마 설정
      setTheme: (theme: Theme) => {
        set({ theme });
      },

      // 에러 초기화
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'user-storage', // localStorage 키
      // 민감한 정보는 저장하지 않도록 부분적으로만 persist
      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        user: state.user,
        token: state.token, // 토큰도 저장
        theme: state.theme,
      }),
    }
  )
);

// 편의 함수들
export const useUser = () => useUserStore((state) => state.user);
export const useIsLoggedIn = () => useUserStore((state) => state.isLoggedIn);
export const useTheme = () => useUserStore((state) => state.theme);
export const useUserActions = () => useUserStore((state) => ({
  login: state.login,
  logout: state.logout,
  signup: state.signup,
  updateProfile: state.updateProfile,
  setTheme: state.setTheme,
  clearError: state.clearError,
}));