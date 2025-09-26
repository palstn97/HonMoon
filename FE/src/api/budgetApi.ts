// src/api/budgetApi.ts

import axiosInstance from './axiosInstance';
import type {
  BudgetRequestDto,
  BudgetExpenseRequestDto,
  ChecklistResponseDto,
  ChecklistRequestDto
} from '../types/budget';

// 체크리스트 API
export const checklistApi = {
  // 체크리스트 목록 조회 - fetch 사용
  getChecklists: async (): Promise<ChecklistResponseDto[]> => {
    // 토큰 찾기
    let token = localStorage.getItem('token') || 
               localStorage.getItem('authToken') ||
               localStorage.getItem('accessToken');
    
    // user-storage에서 토큰 찾기
    if (!token) {
      const userStorage = localStorage.getItem('user-storage');
      if (userStorage) {
        const userData = JSON.parse(userStorage);
        token = userData?.state?.token || userData?.token;
      }
    }
    
    if (!token) {
      throw new Error('인증 토큰이 없습니다.');
    }

    const API_BASE_URL = 'http://j13a606.p.ssafy.io:8081';
    const response = await fetch(`${API_BASE_URL}/api/checklist`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`서버 오류: ${response.status}`);
    }

    return response.json();
  },

  // 체크리스트 항목 생성 - fetch 사용
  createChecklist: async (data: ChecklistRequestDto): Promise<ChecklistResponseDto> => {
    let token = localStorage.getItem('token') || 
               localStorage.getItem('authToken') ||
               localStorage.getItem('accessToken');
    
    if (!token) {
      const userStorage = localStorage.getItem('user-storage');
      if (userStorage) {
        const userData = JSON.parse(userStorage);
        token = userData?.state?.token || userData?.token;
      }
    }
    
    if (!token) {
      throw new Error('인증 토큰이 없습니다.');
    }

    const API_BASE_URL = 'http://j13a606.p.ssafy.io:8081';
    const response = await fetch(`${API_BASE_URL}/api/checklist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`서버 오류: ${response.status}`);
    }

    return response.json();
  },

  // 체크리스트 항목 수정 - fetch 사용
  updateChecklist: async (id: number, data: ChecklistRequestDto): Promise<ChecklistResponseDto> => {
    let token = localStorage.getItem('token') || 
               localStorage.getItem('authToken') ||
               localStorage.getItem('accessToken');
    
    if (!token) {
      const userStorage = localStorage.getItem('user-storage');
      if (userStorage) {
        const userData = JSON.parse(userStorage);
        token = userData?.state?.token || userData?.token;
      }
    }
    
    if (!token) {
      throw new Error('인증 토큰이 없습니다.');
    }

    const API_BASE_URL = 'http://j13a606.p.ssafy.io:8081';
    const response = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`서버 오류: ${response.status}`);
    }

    return response.json();
  },

  // 체크리스트 항목 삭제 - fetch 사용
  deleteChecklist: async (id: number): Promise<string> => {
    let token = localStorage.getItem('token') || 
               localStorage.getItem('authToken') ||
               localStorage.getItem('accessToken');
    
    if (!token) {
      const userStorage = localStorage.getItem('user-storage');
      if (userStorage) {
        const userData = JSON.parse(userStorage);
        token = userData?.state?.token || userData?.token;
      }
    }
    
    if (!token) {
      throw new Error('인증 토큰이 없습니다.');
    }

    const API_BASE_URL = 'http://j13a606.p.ssafy.io:8081';
    const response = await fetch(`${API_BASE_URL}/api/checklist/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`서버 오류: ${response.status}`);
    }

    return response.text();
  }
};

// 예산 API
export const budgetApi = {
  // 예산 생성
  createBudget: async (data: BudgetRequestDto): Promise<string> => {
    const response = await axiosInstance.post('/api/budget/one', data);
    return response.data;
  },

  // 특정 예산 조회
  getBudget: async (budgetId: number): Promise<any> => {
    const response = await axiosInstance.get(`/api/budget/${budgetId}`);
    return response.data;
  },

  // 예산 수정
  updateBudget: async (budgetId: number, data: BudgetRequestDto): Promise<string> => {
    const response = await axiosInstance.patch(`/api/budget/${budgetId}`, data);
    return response.data;
  },

  // 예산 삭제
  deleteBudget: async (budgetId: number): Promise<string> => {
    const response = await axiosInstance.delete(`/api/budget/${budgetId}`);
    return response.data;
  },

  // 커플 예산 목록 조회
  getBudgetList: async (coupleId: number): Promise<any> => {
    const response = await axiosInstance.get(`/api/budget/list/${coupleId}`);
    return response.data;
  }
};

// 지출 내역 API
export const expenseApi = {
  // 지출 내역 생성
  createExpense: async (data: BudgetExpenseRequestDto): Promise<string> => {
    const response = await axiosInstance.post('/api/budget/expense', data);
    return response.data;
  },

  // 특정 지출 내역 조회
  getExpense: async (expenseId: number): Promise<any> => {
    const response = await axiosInstance.get(`/api/budget/expense/${expenseId}`);
    return response.data;
  },

  // 지출 내역 수정
  updateExpense: async (expenseId: number, data: BudgetExpenseRequestDto): Promise<string> => {
    const response = await axiosInstance.patch(`/api/budget/expense/${expenseId}`, data);
    return response.data;
  },

  // 지출 내역 삭제
  deleteExpense: async (expenseId: number): Promise<string> => {
    const response = await axiosInstance.delete(`/api/budget/expense/${expenseId}`);
    return response.data;
  },

  // 예산별 지출 내역 목록 조회
  getExpenseList: async (budgetId: number): Promise<any> => {
    const response = await axiosInstance.get(`/api/budget/expense/list/${budgetId}`);
    return response.data;
  }
};

// 통합 예산 API (편의성을 위한 래퍼 함수들)
export const budgetService = {
  // 예산 목록과 체크리스트를 함께 조회하여 통합 데이터 생성
  getBudgetOverview: async (coupleId: number): Promise<{
    budgets: any[];
    checklists: ChecklistResponseDto[];
    stats: {
      totalBudget: number;
      totalSpent: number;
      totalRemaining: number;
      completedCategories: number;
      totalCategories: number;
    };
  }> => {
    try {
      const [budgetsResponse, checklistsResponse] = await Promise.all([
        budgetApi.getBudgetList(coupleId),
        checklistApi.getChecklists()
      ]);

      // API 응답이 문자열로 오는 경우를 대비해 파싱
      let budgets = [];
      try {
        budgets = typeof budgetsResponse === 'string' 
          ? JSON.parse(budgetsResponse) 
          : budgetsResponse;
      } catch (e) {
        console.warn('Budget list parsing failed:', e);
        budgets = [];
      }

      const checklists = checklistsResponse || [];

      // 통계 계산
      const stats = {
        totalBudget: budgets.reduce((sum: number, budget: any) => sum + (budget.total || 0), 0),
        totalSpent: budgets.reduce((sum: number, budget: any) => sum + (budget.spentAmount || 0), 0),
        totalRemaining: budgets.reduce((sum: number, budget: any) => sum + (budget.total || 0) - (budget.spentAmount || 0), 0),
        completedCategories: checklists.filter((item) => item.isCompleted).length,
        totalCategories: checklists.length,
      };

      return { budgets, checklists, stats };
    } catch (error) {
      console.error('Failed to fetch budget overview:', error);
      throw error;
    }
  },

  // 예산 생성과 동시에 체크리스트 업데이트
  createBudgetWithChecklist: async (
    budgetData: BudgetRequestDto,
    checklistData: Partial<ChecklistRequestDto>
  ): Promise<string> => {
    try {
      // 예산 생성
      const budgetResult = await budgetApi.createBudget(budgetData);
      
      // 체크리스트 업데이트 (필요한 경우)
      if (checklistData && budgetData.checklistId) {
        await checklistApi.updateChecklist(budgetData.checklistId, checklistData as ChecklistRequestDto);
      }
      
      return budgetResult;
    } catch (error) {
      console.error('Failed to create budget with checklist:', error);
      throw error;
    }
  }
};

export default {
  checklistApi,
  budgetApi,
  expenseApi,
  budgetService
};