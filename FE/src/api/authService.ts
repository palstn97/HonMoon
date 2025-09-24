// // src/services/authService.ts
// import type { SignupPayload, SignupResponse, ApiError } from '../types/auth';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://j13a606.p.ssafy.io:8081';

// export interface LoginPayload {
//   email: string;
//   password: string;
// }

// export interface LoginResponse {
//   message: string;
//   data: {
//     status: string;
//     code: string;
//     message: string;
//     result: {
//       email: string;
//       coupleId: number | null;
//     };
//   };
// }

// export interface AuthError {
//   message: string;
//   code?: string;
// }

// // 로그인 API
// export async function login(payload: LoginPayload): Promise<LoginResponse> {
//   console.log('로그인 요청:', payload);
  
//   const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
//     method: 'POST',
//     headers: { 
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(payload),
//   });

//   console.log('로그인 응답 상태:', response.status);

//   if (!response.ok) {
//     const errorText = await response.text();
//     console.error('로그인 에러 응답:', errorText);
    
//     try {
//       const errorData = JSON.parse(errorText) as AuthError;
//       throw new Error(errorData.message || `로그인 실패 (${response.status})`);
//     } catch {
//       throw new Error(`로그인 실패 (${response.status})`);
//     }
//   }

//   const result = await response.json();
//   console.log('로그인 성공:', result);
//   return result;
// }

// // 회원가입 API
// export async function signup(payload: SignupPayload): Promise<SignupResponse> {
//   console.log('회원가입 요청:', payload);
//   console.log('API URL:', `${API_BASE_URL}/api/users/signup`);
  
//   // API에 맞는 payload 형태로 변환
//   const apiPayload = {
//   email: payload.email,
//   password: payload.password,
//   name: payload.name,
//   inviteCode: payload.inviteCode || null,
//   selectedCategories: payload.selectedCategories || [] // 이 줄 추가!
// };

//   const response = await fetch(`${API_BASE_URL}/api/users/signup`, {
//     method: 'POST',
//     headers: { 
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(apiPayload),
//   });

//   console.log('회원가입 응답 상태:', response.status);

//   if (!response.ok) {
//     const errorText = await response.text();
//     console.error('회원가입 에러 응답:', errorText);
    
//     try {
//       const errorData = JSON.parse(errorText) as ApiError;
//       throw new Error(errorData.message || `회원가입 실패 (${response.status})`);
//     } catch {
//       throw new Error(`회원가입 실패 (${response.status})`);
//     }
//   }

//   const result = await response.json();
//   console.log('회원가입 성공:', result);
//   return result;
// }

// src/api/authService.ts

// 공통 응답 래퍼 (백엔드 APIResponse와 매칭)
export type ApiEnvelope<T> = {
  status: 'SUCCESS' | 'FAIL';
  code: string;     // e.g. CREATED, SUCCESS, ...
  message: string;
  result: T;
};

// 백엔드 UserResponseDto와 매칭
export type UserResponse = {
  id: number;
  name: string;
  email: string;
  coupleId: number | null;
};

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  data: {
    status: string;
    code: string;
    message: string;
    result: {
      email: string;
      coupleId: number | null;
    };
  };
}

export interface AuthError {
  message: string;
  code?: string;
}

// 회원가입 페이로드(백엔드 UserRequestDto와 1:1 매칭)
export type SignupPayload = {
  email: string;
  password: string;
  name: string;
  inviteCode?: string;       // 선택 (있으면 포함)
  selectedCategories: number[];
};

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://j13a606.p.ssafy.io:8081';

// -------------------- 유틸 --------------------
function parseJsonSafe<T = unknown>(text: string): T | null {
  try { return JSON.parse(text) as T; } catch { return null; }
}

function extractToken(response: Response, body: any): string | null {
  const header = response.headers.get('Authorization') || response.headers.get('authorization');
  if (header) return header.replace(/^Bearer\s+/i, '');
  return body?.data?.token ?? body?.token ?? null;
}

// -------------------- 로그인 --------------------
export async function login(
  payload: LoginPayload
): Promise<{ body: LoginResponse; token: string | null }> {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // credentials: 'include', // 세션 기반이면 사용
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  if (!res.ok) {
    const err = parseJsonSafe<AuthError>(text);
    throw new Error(err?.message || `로그인 실패 (${res.status})`);
  }

  const body = parseJsonSafe<LoginResponse>(text)!;
  const token = extractToken(res, body);
  return { body, token };
}

// -------------------- 회원가입 (inviteCode 포함, JSON) --------------------
export async function signup(
  payload: SignupPayload
): Promise<ApiEnvelope<UserResponse>> {
  const apiPayload = {
    email: payload.email.trim(),
    password: payload.password,
    name: payload.name.trim(),
    ...(payload.inviteCode && payload.inviteCode.trim()
      ? { inviteCode: payload.inviteCode.trim() }
      : {}),
    selectedCategories: Array.isArray(payload.selectedCategories)
      ? payload.selectedCategories
          .map(Number)
          .filter((n) => Number.isFinite(n) && n > 0)
      : [],
  };

  const res = await fetch(`${API_BASE_URL}/api/users/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(apiPayload),
  });

  const text = await res.text();
  const body = parseJsonSafe<ApiEnvelope<UserResponse>>(text);

  if (!res.ok) {
    throw new Error(body?.message || `회원가입 실패 (${res.status})`);
  }
  if (!body) throw new Error('빈 응답입니다.');
  if (body.status !== 'SUCCESS') {
    throw new Error(`${body.code}: ${body.message}`);
  }
  return body;
}
