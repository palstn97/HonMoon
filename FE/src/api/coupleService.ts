// src/api/coupleService.ts

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://j13a606.p.ssafy.io:8081';

// -------------------- 타입 정의 --------------------
export interface InviteCodeGeneratePayload {
  email: string;
}

export interface InviteCodeGenerateResponse {
  message: string;
  data: string; // 초대 코드
}

export interface InviteCodeAcceptPayload {
  email: string;
}

export interface InviteCodeAcceptResponse {
  message: string;
  data: null;
}

// -------------------- 유틸 --------------------
function parseJsonSafe<T = unknown>(text: string): T | null {
  try { 
    return JSON.parse(text) as T; 
  } catch { 
    return null; 
  }
}

function extractToken(response: Response, body: any): string | null {
  const header = response.headers.get('Authorization') || response.headers.get('authorization');
  if (header) return header.replace(/^Bearer\s+/i, '');
  return body?.data?.token ?? body?.token ?? null;
}

// -------------------- 초대 코드 생성 --------------------
export async function generateInviteCode(
  payload: InviteCodeGeneratePayload
): Promise<InviteCodeGenerateResponse> {
  const res = await fetch(`${API_BASE_URL}/api/couple/invite`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  const body = parseJsonSafe<InviteCodeGenerateResponse>(text);

  if (!res.ok) {
    throw new Error(body?.message || `초대 코드 생성 실패 (${res.status})`);
  }
  
  if (!body) {
    throw new Error('빈 응답입니다.');
  }

  return body;
}

// -------------------- 초대 코드 수락 --------------------
export async function acceptInviteCode(
  inviteCode: string,
  payload: InviteCodeAcceptPayload
): Promise<{ body: InviteCodeAcceptResponse; token: string | null }> {
  const res = await fetch(`${API_BASE_URL}/api/couple/invite/accept/${inviteCode}`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  const body = parseJsonSafe<InviteCodeAcceptResponse>(text);

  if (!res.ok) {
    throw new Error(body?.message || `초대 코드 수락 실패 (${res.status})`);
  }
  
  if (!body) {
    throw new Error('빈 응답입니다.');
  }

  // JWT 토큰 추출 (커플 연동 완료 시 발급)
  const token = extractToken(res, body);
  
  return { body, token };
}
