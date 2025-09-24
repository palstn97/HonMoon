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

export interface AuthError {
  message: string;
  code?: string;
}

// 회원가입 페이로드(백엔드 UserRequestDto와 1:1 매칭)
export type SignupPayload = {
  email: string;
  password: string;
  name: string;
  inviteCode?: string; // 선택 (있으면 포함)
  selectedCategories: number[];
};

// =================== 환경설정 ===================
const API_BASE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, '') ||
  'http://localhost:8081';

// 공통 URL 조합
const url = (p: string) => `${API_BASE_URL}${p.startsWith('/') ? p : `/${p}`}`;

// =================== 유틸 ===================
function parseJsonSafe<T = unknown>(text: string): T | null {
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

// 백엔드가 토큰을 어디에 주든 최대한 찾아낸다.
function extractToken(response: Response, body: any): string | null {
  const header =
    response.headers.get('Authorization') ||
    response.headers.get('authorization');
  if (header) {
    const m = header.match(/Bearer\s+(.+)$/i);
    if (m) return m[1];
  }
  return (
    body?.data?.token ??
    body?.data?.result?.token ??
    body?.result?.token ??
    body?.token ??
    null
  );
}

async function asTextOrJson(res: Response) {
  const text = await res.text();
  const json = parseJsonSafe<any>(text);
  return { text, json };
}

function ensureSuccessEnvelope<T>(
  env: ApiEnvelope<T> | null,
  res: Response,
  fallback = '요청에 실패했습니다.',
): ApiEnvelope<T> {
  if (!env) throw new Error(fallback);
  if (env.status !== 'SUCCESS') {
    // 백엔드 표준 에러 문구 사용
    throw new Error(
      env.message || `${env.code || 'ERROR'}: ${fallback} (${res.status})`,
    );
  }
  return env;
}

// =================== 로그인 ===================
export async function login(
  payload: LoginPayload,
): Promise<{ user: UserResponse; token: string | null }> {
  const res = await fetch(url('/api/auth/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // credentials: 'include', // 쿠키 세션이면 해제
    body: JSON.stringify({
      email: payload.email.trim(),
      password: payload.password,
    }),
  });

  const { json, text } = await asTextOrJson(res);

  if (!res.ok) {
    const err = (json as AuthError) || { message: text };
    throw new Error(
      err?.message
        ? `로그인 실패: ${err.message}`
        : `로그인 실패 (${res.status})`,
    );
  }

  // 로그인 응답에서 유저 정보 추출
  const token = extractToken(res, json);

  // envelope 형태의 응답인지 확인
  let userInfo: UserResponse;
  if (json?.result) {
    // envelope 형태: { status, code, message, result: UserResponse }
    userInfo = json.result;
  } else if (json?.data?.result) {
    // 중첩된 형태: { data: { result: UserResponse } }
    userInfo = json.data.result;
  } else if (json?.id && json?.email && json?.name) {
    // 직접적인 UserResponse 형태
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

  const res = await fetch(url('/api/users/signup'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(apiPayload),
  });

  const { json, text } = await asTextOrJson(res);
  if (!res.ok) {
    // 백엔드가 envelope를 에러에서도 유지하면 그 문구를 사용
    const env = parseJsonSafe<ApiEnvelope<any>>(text);
    if (env?.message) throw new Error(env.message);
    const err = (json as AuthError) || { message: text };
    throw new Error(err?.message || `회원가입 실패 (${res.status})`);
  }

  // 정상 응답(envelope) 보장
  const env = ensureSuccessEnvelope<ApiEnvelope<UserResponse>['result']>(
    json as ApiEnvelope<UserResponse>,
    res,
    '빈 응답입니다.',
  );

  return env;
}
