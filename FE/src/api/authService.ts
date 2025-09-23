// src/services/authService.ts
import type { SignupPayload, SignupResponse, ApiError } from '../types/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://j13a606.p.ssafy.io:8081';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  data: {
    result: any;
    id: number;
    email: string;
    name: string;
    token: string;
  };
}

export interface AuthError {
  message: string;
  code?: string;
}

// 로그인 API
export async function login(payload: LoginPayload): Promise<LoginResponse> {
  console.log('로그인 요청:', payload);
  
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  console.log('로그인 응답 상태:', response.status);

  if (!response.ok) {
    const errorText = await response.text();
    console.error('로그인 에러 응답:', errorText);
    
    try {
      const errorData = JSON.parse(errorText) as AuthError;
      throw new Error(errorData.message || `로그인 실패 (${response.status})`);
    } catch {
      throw new Error(`로그인 실패 (${response.status})`);
    }
  }

  const result = await response.json();
  console.log('로그인 성공:', result);
  return result;
}

// 회원가입 API
export async function signup(payload: SignupPayload): Promise<SignupResponse> {
  console.log('회원가입 요청:', payload);
  console.log('API URL:', `${API_BASE_URL}/api/users/signup`);
  
  // API에 맞는 payload 형태로 변환
  const apiPayload = {
    email: payload.email,
    password: payload.password,
    name: payload.name,
    inviteCode: payload.inviteCode || null,
    // selectedCategories는 별도 API로 처리하거나 제외
  };

  const response = await fetch(`${API_BASE_URL}/api/users/signup`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(apiPayload),
  });

  console.log('회원가입 응답 상태:', response.status);

  if (!response.ok) {
    const errorText = await response.text();
    console.error('회원가입 에러 응답:', errorText);
    
    try {
      const errorData = JSON.parse(errorText) as ApiError;
      throw new Error(errorData.message || `회원가입 실패 (${response.status})`);
    } catch {
      throw new Error(`회원가입 실패 (${response.status})`);
    }
  }

  const result = await response.json();
  console.log('회원가입 성공:', result);
  return result;
}