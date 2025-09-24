// src/api/coupleService.ts
import type {
  InviteCodeResponse,
  AcceptInviteResponse,
  GetCoupleInfoResponse,
  DisconnectCoupleResponse,
} from '../types/couple';

// Vite .env : VITE_API_BASE_URL 비어 있으면 ''로 두고 프록시(/api) 사용
const API_BASE =
  (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, '') || '';
const PREFIX = '/api'; // 프록시 엔드포인트

const buildUrl = (path: string) =>
  `${API_BASE}${PREFIX}${path.startsWith('/') ? path : `/${path}`}`;

const getAuthToken = () => localStorage.getItem('token');
const headers = () => {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  const t = getAuthToken();
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
};
const handleError = async (res: Response): Promise<never> => {
  let msg = `요청 실패 (${res.status})`;
  try {
    const data = await res.json();
    msg = data?.message || msg;
  } catch {}
  throw new Error(msg);
};

// ── API ──────────────────────────────────────────────────────────────────────
export const generateInviteCode = async (
  email: string,
): Promise<InviteCodeResponse> => {
  const res = await fetch(buildUrl('/couple/invite'), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email }),
  });
  if (!res.ok) await handleError(res);
  return res.json();
};

export const acceptInvite = async (
  inviteCode: string,
  email: string,
): Promise<AcceptInviteResponse> => {
  const res = await fetch(buildUrl(`/couple/invite/accept/${inviteCode}`), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email }),
  });
  if (!res.ok) await handleError(res);
  return res.json();
};

export const getCoupleInfo = async (): Promise<GetCoupleInfoResponse> => {
  const res = await fetch(buildUrl('/couple/info'), {
    method: 'GET',
    headers: headers(),
  });
  if (!res.ok) await handleError(res);
  return res.json();
};

export const disconnectCouple = async (): Promise<DisconnectCoupleResponse> => {
  const res = await fetch(buildUrl('/couple/disconnect'), {
    method: 'DELETE',
    headers: headers(),
  });
  if (!res.ok) await handleError(res);
  return res.json();
};

export const validateInviteCode = async (
  inviteCode: string,
): Promise<{ isValid: boolean; message: string }> => {
  const res = await fetch(buildUrl(`/couple/invite/validate/${inviteCode}`), {
    method: 'GET',
    headers: headers(),
  });
  if (!res.ok) await handleError(res);
  return res.json();
};
