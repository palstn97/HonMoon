// // // src/services/auth.api.ts

// // export interface LoginPayload {
// //   email: string;
// //   password: string;
// // }

// // export interface LoginResponse {
// //   userId: string;
// //   token: string;
// //   nickname: string;
// // }

// // export interface AuthError {
// //   message: string;
// //   code?: string;
// // }

// // export async function login(payload: LoginPayload): Promise<LoginResponse> {
// //   const response = await fetch('/api/auth/login', {
// //     method: 'POST',
// //     headers: { 'Content-Type': 'application/json' },
// //     body: JSON.stringify(payload),
// //   });

// //   if (!response.ok) {
// //     const body = (await response.json().catch(() => ({}))) as AuthError;
// //     throw new Error(body.message || `로그인 실패 (${response.status})`);
// //   }

// //   return response.json() as Promise<LoginResponse>;
// // }

// // src/services/auth.api.ts
// import type { SignupPayload, SignupResponse, ApiError } from '../types/auth';

// export interface LoginPayload {
//   email: string;
//   password: string;
// }

// export interface LoginResponse {
//   userId: string;
//   token: string;
//   nickname: string;
// }

// export interface AuthError {
//   message: string;
//   code?: string;
// }

// export async function login(payload: LoginPayload): Promise<LoginResponse> {
//   const response = await fetch('/api/auth/login', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(payload),
//   });

//   if (!response.ok) {
//     const body = (await response.json().catch(() => ({}))) as AuthError;
//     throw new Error(body.message || `로그인 실패 (${response.status})`);
//   }

//   return response.json() as Promise<LoginResponse>;
// }

// export async function signup(payload: SignupPayload): Promise<SignupResponse> {
//   const response = await fetch('http://localhost:8080/api/users/signup', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(payload),
//   });

//   if (!response.ok) {
//     const body = (await response.json().catch(() => ({}))) as ApiError;
//     throw new Error(body.message || `회원가입 실패 (${response.status})`);
//   }

//   return response.json() as Promise<SignupResponse>;
// }

// src/services/authService.ts
import type { SignupPayload, SignupResponse, ApiError } from '../types/auth';
import { getTheme, getChecklistData } from '../utils/checklistStorage';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  userId: string;
  token: string;
  nickname: string;
}

export interface AuthError {
  message: string;
  code?: string;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as AuthError;
    throw new Error(body.message || `로그인 실패 (${response.status})`);
  }

  return response.json() as Promise<LoginResponse>;
}

export async function signup(payload: SignupPayload): Promise<SignupResponse> {
  // Mock 데이터를 사용한 회원가입 시뮬레이션
  console.log('=== 회원가입 Mock 테스트 시작 ===');
  console.log('요청 데이터:', payload);
  
  // 로컬 스토리지에서 저장된 데이터 확인
  const savedTheme = getTheme();
  const savedChecklist = getChecklistData();
  
  console.log('저장된 테마:', savedTheme);
  console.log('저장된 카테고리 데이터:', savedChecklist);
  console.log('카테고리 배열:', payload.selectedCategories);
  
  // 1-2초 지연 시뮬레이션 (실제 네트워크 요청처럼)
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // 간단한 유효성 검증 시뮬레이션
  if (!payload.email || !payload.password) {
    throw new Error('이메일과 비밀번호는 필수입니다.');
  }
  
  if (payload.email === 'duplicate@test.com') {
    throw new Error('이미 존재하는 이메일입니다.');
  }
  
  if (payload.inviteCode === 'INVALID') {
    throw new Error('유효하지 않은 초대코드입니다.');
  }
  
  // 성공 응답 시뮬레이션
  const mockResponse: SignupResponse = {
    message: "회원가입이 완료되었습니다.",
    data: {
      id: Math.floor(Math.random() * 1000) + 1,
      email: payload.email,
      name: payload.name
    }
  };
  
  console.log('Mock 응답:', mockResponse);
  console.log('=== 회원가입 Mock 테스트 완료 ===');
  
  return mockResponse;
}

// 실제 API를 사용하려면 아래 주석을 해제하고 위의 signup 함수를 교체하세요
/*
export async function signup(payload: SignupPayload): Promise<SignupResponse> {
  const response = await fetch('http://j13a606.p.ssafy.io:8081/api/users/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as ApiError;
    throw new Error(body.message || `회원가입 실패 (${response.status})`);
  }

  return response.json() as Promise<SignupResponse>;
}
*/