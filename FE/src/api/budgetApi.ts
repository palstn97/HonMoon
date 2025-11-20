// src/api/budgetApi.ts
import apiClient from './apiClient';

// ✅ 백엔드 BudgetRequestDto와 매칭
export type BudgetDto = {
  coupleId: number;
  checklistId: number;
  total: number;
  spentAmount: number;
};

export const budgetApi = {
  /**
   * 커플 ID로 예산 목록 조회
   */
  getBudgetList: async (coupleId: number): Promise<BudgetDto[]> => {
    const res = await apiClient.get(`/api/budget/list/${coupleId}`);
    return res.data;
  },

  /**
   * 예산 등록
   */
  createBudget: async (data: BudgetDto): Promise<any> => {
    const res = await apiClient.post('/api/budget/one', data);
    return res.data;
  },

  /**
   * 예산 수정
   */
  updateBudget: async (budgetId: number, data: BudgetDto): Promise<any> => {
    const res = await apiClient.patch(`/api/budget/${budgetId}`, data);
    return res.data;
  },

  /**
   * 예산 삭제
   */
  deleteBudget: async (budgetId: number): Promise<any> => {
    const res = await apiClient.delete(`/api/budget/${budgetId}`);
    return res.data;
  },
};
