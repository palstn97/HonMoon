// src/stores/cardStore.ts
import { create } from 'zustand';
import { cardApi } from '../api/cardApi';
import type { RecommendedCard, UserCardData, TransactionItem } from '../types/card';

interface CardStore {
  // 상태 - Budget.tsx의 패턴과 동일
  recommendations: RecommendedCard[];
  transactions: TransactionItem[];
  userCards: UserCardData[];
  loading: {
    isLoading: boolean;
    error: string | null;
  };

  // 액션들 - Budget.tsx의 actions 패턴과 완전히 동일
  actions: {
    initialize: () => Promise<void>;
    fetchRecommendations: () => Promise<void>;
    fetchTransactions: () => Promise<void>;
    addToWallet: (cardId: string) => Promise<void>;
    clearError: () => void;
  };
}

export const useCardStore = create<CardStore>((set, get) => ({
  // 초기 상태
  recommendations: [],
  transactions: [],
  userCards: [],
  loading: {
    isLoading: false,
    error: null,
  },

  // 액션들 - Budget.tsx의 actions와 동일한 구조
  actions: {
    // Budget.tsx와 완전히 동일한 초기화 패턴
    initialize: async () => {
      set((state) => ({
        loading: { ...state.loading, isLoading: true, error: null }
      }));

      try {
        // 병렬로 데이터 가져오기 - Budget.tsx와 동일한 패턴
        const [recommendations, transactions] = await Promise.all([
          cardApi.getRecommendations(),
          cardApi.getTransactions()
        ]);

        set({
          recommendations,
          transactions,
          loading: { isLoading: false, error: null }
        });
      } catch (error) {
        set((state) => ({
          loading: {
            isLoading: false,
            error: error instanceof Error ? error.message : '데이터 로드 실패'
          }
        }));
      }
    },

    // 개별 데이터 가져오기
    fetchRecommendations: async () => {
      set((state) => ({
        loading: { ...state.loading, isLoading: true }
      }));

      try {
        const recommendations = await cardApi.getRecommendations();
        set((state) => ({
          recommendations,
          loading: { ...state.loading, isLoading: false }
        }));
      } catch (error) {
        set((state) => ({
          loading: {
            ...state.loading,
            isLoading: false,
            error: '카드 추천 조회 실패'
          }
        }));
      }
    },

    fetchTransactions: async () => {
      try {
        const transactions = await cardApi.getTransactions();
        set({ transactions });
      } catch (error) {
        set((state) => ({
          loading: {
            ...state.loading,
            error: '거래 내역 조회 실패'
          }
        }));
      }
    },

    // 지갑에 카드 추가
    addToWallet: async (cardId: string) => {
      try {
        await cardApi.addToWallet(cardId);
        // 성공 메시지 표시 등 추가 로직
        console.log('카드가 지갑에 추가되었습니다');
      } catch (error) {
        set((state) => ({
          loading: {
            ...state.loading,
            error: '카드 지갑 추가 실패'
          }
        }));
      }
    },

    // Budget.tsx와 동일한 에러 클리어
    clearError: () => {
      set((state) => ({
        loading: { ...state.loading, error: null }
      }));
    }
  }
}));