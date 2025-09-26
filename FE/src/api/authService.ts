import apiClient from './apiClient';

// src/api/authService.ts
export type ApiEnvelope<T> = {
  status: 'SUCCESS' | 'FAIL';
  code: string; // e.g. CREATED, SUCCESS, ...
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

// 회원가입 페이로드(백엔드 UserRequestDto와 1:1 매칭)
export type SignupPayload = {
  email: string;
  password: string;
  name: string;
  inviteCode?: string; // 선택 (있으면 포함)
  selectedCategories: number[];
};

// 백엔드가 토큰을 어디에 주든 최대한 찾아낸다.
function extractToken(response: any): string | null {
  // axios 응답에서 헤더 확인 (대소문자 구분 없이)
  const headers = response.headers;
  const authHeader = headers?.authorization || headers?.Authorization || headers?.['Authorization'] || headers?.['authorization'];
  
  console.log('Response headers:', headers);
  console.log('Auth header found:', authHeader);
  
  if (authHeader) {
    const m = authHeader.match(/Bearer\s+(.+)$/i);
    if (m) {
      console.log('JWT token extracted from header:', m[1]);
      return m[1];
    }
  }
  
  // 헤더에서 찾지 못했을 때 body에서 찾기 (fallback)
  const body = response.data;
  const tokenFromBody = (
    body?.data?.token ??
    body?.data?.result?.token ??
    body?.result?.token ??
    body?.token ??
    null
  );
  
  if (tokenFromBody) {
    console.log('JWT token extracted from body:', tokenFromBody);
  } else {
    console.log('No JWT token found in response');
  }
  
  return tokenFromBody;
}

// =================== 로그인 ===================
export async function login(
  payload: LoginPayload,
): Promise<{ user: UserResponse; token: string | null }> {
  const response = await apiClient.post('/api/auth/login', {
    email: payload.email.trim(),
    password: payload.password,
  });

  const token = extractToken(response);

  const json = response.data;
  let userInfo: UserResponse;
  if (json?.result) {
    userInfo = json.result;
  } else if (json?.data?.result) {
    userInfo = json.data.result;
  } else if (json?.id && json?.email && json?.name) {
    userInfo = json;
  } else {
    throw new Error('로그인 응답에서 유저 정보를 찾을 수 없습니다.');
  }

  return { user: userInfo, token };
}

// =================== 회원가입 (inviteCode 포함) ===================
export async function signup(
  payload: SignupPayload,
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

  const response = await apiClient.post<ApiEnvelope<UserResponse>>('/api/users/signup', apiPayload);
  return response.data;
}
