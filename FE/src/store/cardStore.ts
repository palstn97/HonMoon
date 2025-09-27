// cardStore.ts
import { create } from 'zustand';
import { linkCard, getTransactions, getRecommendedCards } from '../api/cardApi';

// 카드 데이터 타입 정의
interface CardData {
  cardNo: string;
  cvc: number;
  cardIssuerName: string;
  cardName: string;
}

// Store 상태 타입 정의
interface CardStore {
  // 상태
  transactions: string[];
  recommendedCards: string[];
  isLoading: boolean;
  error: string | null;
  
  // 액션
  fetchTransactions: () => Promise<void>;
  fetchRecommendedCards: () => Promise<void>;
  addCard: (cardData: CardData) => Promise<void>;
  clearError: () => void;
}

// Zustand store 생성
export const useCardStore = create<CardStore>((set, get) => ({
  // 초기 상태
  transactions: [],
  recommendedCards: [],
  isLoading: false,
  error: null,

  // 거래 내역 조회
  fetchTransactions: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getTransactions();
      set({ transactions: data, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '거래 내역을 불러오는데 실패했습니다',
        isLoading: false 
      });
    }
  },

  // 카드 추천 조회
  fetchRecommendedCards: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getRecommendedCards();
      set({ recommendedCards: data, isLoading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '카드 추천을 불러오는데 실패했습니다',
        isLoading: false 
      });
    }
  },

  // 카드 연동
  addCard: async (cardData: CardData) => {
    set({ isLoading: true, error: null });
    try {
      await linkCard(cardData);
      set({ isLoading: false });
      // 카드 연동 후 거래 내역 새로고침
      get().fetchTransactions();
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : '카드 연동에 실패했습니다',
        isLoading: false 
      });
    }
  },

  // 에러 초기화
  clearError: () => set({ error: null }),
}));