// api/cardApi.ts
import { useUserStore } from '../store/useUserStore';

export interface LinkCardRequest {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

export interface LinkedCardResponse {
  id?: number | string;
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/cards`;

// 공통 fetch 유틸
async function authorizedFetch<T = any>(url: string, options: RequestInit = {}): Promise<T> {
  const token = useUserStore.getState().token;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    // 서버가 에러 바디를 주면 읽어서 메시지 보강
    let detail = '';
    try { detail = await response.text(); } catch {}
    throw new Error(`HTTP ${response.status} ${response.statusText}${detail ? ` - ${detail}` : ''}`);
  }

  // 응답이 비어있을 수 있으니 방어
  const text = await response.text();
  return text ? (JSON.parse(text) as T) : (undefined as T);
}

// 카드 연동 API
export const linkCard = async (cardData: LinkCardRequest): Promise<LinkedCardResponse> => {
  const result = await authorizedFetch<LinkedCardResponse>(`${BASE_URL}/link`, {
    method: 'POST',
    body: JSON.stringify(cardData),
  });

  console.log('카드 연동 응답:', result);
  return result;
};

// 거래 내역 조회 API (["string"])
export const getTransactions = () => {
  return authorizedFetch<string[]>(`${BASE_URL}/transactions`, { method: 'GET' });
};

// 카드 추천 조회 API (필요시 타입 맞춰서)
export const getRecommendedCards = () => {
  return authorizedFetch<string[]>(`${BASE_URL}/recommend`, { method: 'GET' });
};
