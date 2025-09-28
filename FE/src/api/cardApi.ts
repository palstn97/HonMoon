// .env에 정의한 서버 주소를 불러오기
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/cards`;

interface CardData {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

// 카드 연동 API
export const linkCard = async (cardData: CardData) => {
  const response = await fetch(`${BASE_URL}/link`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cardData),
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

// 거래 내역 조회 API
export const getTransactions = async () => {
  const response = await fetch(`${BASE_URL}/transactions`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

// 카드 추천 조회 API
export const getRecommendedCards = async () => {
  const response = await fetch(`${BASE_URL}/recommend`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};
