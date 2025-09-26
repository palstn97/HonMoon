// src/types/card.ts

// 백엔드 API 응답 타입 (현재 string[] 반환)
export interface CardRecommendationResponse {
  recommendations: string[];
}

export interface TransactionResponse {
  transactions: string[];
}

// 변환된 거래내역 타입
export interface TransactionItem {
  id: string;
  date: string; // YYYY-MM-DD 형식
  merchant: string; // 상점명
  category: string; // 카테고리 (식비, 교통, 쇼핑 등)
  amount: number; // 결제 금액
  cardName: string; // 사용한 카드명
  transactionType: 'income' | 'expense';
}

// 변환된 거래내역 타입
export interface TransactionItem {
  id: string;
  date: string; // YYYY-MM-DD 형식
  merchant: string; // 상점명
  category: string; // 카테고리 (식비, 교통, 쇼핑 등)
  amount: number; // 결제 금액
  cardName: string; // 사용한 카드명
  transactionType: 'income' | 'expense';
}

// 카드 연동 요청 (API 스펙과 일치)
export interface CardRequest {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

// 추천 카드 정보 (CardItem.tsx와 CardDetailModal.tsx에서 사용)
export interface RecommendedCard {
  id: string;
  cardName: string;
  bankName: string;
  cardImage?: string;
  category: string;
  discountRate: number;
  monthlyLimit: number;
  annualFee: number;
  matchScore: number;
  benefits: string[];
  isRecommended?: boolean;
}

// CardItem.tsx Props
export interface CardItemProps {
  card: RecommendedCard;
  onViewDetails: (card: RecommendedCard) => void;
  onAddToWallet: (cardId: string) => void;
}

// CardDetailModal.tsx Props
export interface CardDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: RecommendedCard | null;
  onAddToWallet: (cardId: string) => void;
}

// 사용자 보유 카드 (CardLists.tsx에서 사용)
export interface UserCardData {
  id: number;
  bankName: string;
  cardName: string;
  cardImage?: string;
  monthlySpent: number;
  expiryDate: string;
  cardType: 'credit' | 'debit' | 'check';
  isActive: boolean;
  addedDate: string;
}

// 카드 추천 페이지용 상태 타입
export interface CardRecommendationState {
  recommendations: RecommendedCard[];
  transactions: TransactionItem[];
  userCards: UserCardData[];
  loading: {
    isLoading: boolean;
    error: string | null;
  };
}