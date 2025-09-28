import { useUserStore } from '../store/useUserStore';

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/cards`;

// 공통 fetch 유틸
async function authorizedFetch(url: string, options: RequestInit = {}) {
  const token = useUserStore.getState().token;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// 카드 연동 API
export const linkCard = async (cardData: {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}) => {
  const result = await authorizedFetch(`${BASE_URL}/link`, {
    method: 'POST',
    body: JSON.stringify(cardData),
  });

  // ✅ 응답 콘솔 출력 (DB에 어떤 값이 저장됐는지 확인 가능)
  console.log('카드 연동 응답:', result);

  return result;
};

// 거래 내역 조회 API
export const getTransactions = () => {
  return authorizedFetch(`${BASE_URL}/transactions`, {
    method: 'GET',
  });
};

// 카드 추천 조회 API
export const getRecommendedCards = () => {
  return authorizedFetch(`${BASE_URL}/recommend`, {
    method: 'GET',
  });
};
