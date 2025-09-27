// cardApi.ts

const BASE_URL = 'http://localhost:8080/api/cards'; // Spring 서버 주소로 수정

// 카드 데이터 타입 정의
interface CardData {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

// 카드 연동 API
export const linkCard = async (cardData: CardData) => {
  try {
    const response = await fetch(`${BASE_URL}/link`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cardData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('카드 연동 API 오류:', error);
    throw error;
  }
};

// 거래 내역 조회 API
export const getTransactions = async () => {
  try {
    const response = await fetch(`${BASE_URL}/transactions`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('거래 내역 API 오류:', error);
    throw error;
  }
};

// 카드 추천 조회 API
export const getRecommendedCards = async () => {
  try {
    const response = await fetch(`${BASE_URL}/recommend`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('카드 추천 API 오류:', error);
    throw error;
  }
};