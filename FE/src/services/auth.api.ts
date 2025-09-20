// src/services/auth.api.ts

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