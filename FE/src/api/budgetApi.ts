// src/api/budgetApi.ts

import type {
  BudgetRequestDto,
  BudgetExpenseRequestDto,
  ChecklistResponseDto,
  ChecklistRequestDto,
} from '../types/budget';

// ✅ 공통: 토큰 가져오기 + 헤더 생성
function getAuthHeaders(contentType: boolean = true) {
  let token =
    localStorage.getItem('token') ||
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

  return {
    ...(contentType ? { 'Content-Type': 'application/json' } : {}),
    Authorization: `Bearer ${token}`,
  };
}

const API_BASE_URL = 'http://j13a606.p.ssafy.io:8081';

// ✅ fetch wrapper
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, options);

  if (!response.ok) {
    throw new Error(`서버 오류: ${response.status}`);
  }

  const contentType = response.headers.get('content-type');
  if (contentType?.includes('application/json')) {
    return (await response.json()) as T;
  }
  return (await response.text()) as T;
}

// ======================= 체크리스트 API =======================
export const checklistApi = {
  getChecklists: async (): Promise<ChecklistResponseDto[]> => {
    return request('/api/checklist', {
      method: 'GET',
      headers: getAuthHeaders(),
    });
  },

  createChecklist: async (data: ChecklistRequestDto): Promise<ChecklistResponseDto> => {
    return request('/api/checklist', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
  },

  updateChecklist: async (id: number, data: ChecklistRequestDto): Promise<ChecklistResponseDto> => {
    return request(`/api/checklist/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
  },

  deleteChecklist: async (id: number): Promise<string> => {
    return request(`/api/checklist/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(false),
    });
  },
};

// ======================= 예산 API =======================
export const budgetApi = {
  createBudget: async (data: BudgetRequestDto): Promise<any> => {
    return request('/api/budget/one', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
  },

  getBudget: async (budgetId: number): Promise<any> => {
    return request(`/api/budget/${budgetId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
  },

  updateBudget: async (budgetId: number, data: BudgetRequestDto): Promise<any> => {
    return request(`/api/budget/${budgetId}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
  },

  deleteBudget: async (budgetId: number): Promise<any> => {
    return request(`/api/budget/${budgetId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(false),
    });
  },

  getBudgetList: async (coupleId: number): Promise<any[]> => {
    return request(`/api/budget/list/${coupleId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
  },
};

// ======================= 지출 API =======================
export const expenseApi = {
  createExpense: async (data: BudgetExpenseRequestDto): Promise<any> => {
    return request('/api/budget/expense', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
  },

  getExpense: async (expenseId: number): Promise<any> => {
    return request(`/api/budget/expense/${expenseId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
  },

  updateExpense: async (expenseId: number, data: BudgetExpenseRequestDto): Promise<any> => {
    return request(`/api/budget/expense/${expenseId}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
  },

  deleteExpense: async (expenseId: number): Promise<any> => {
    return request(`/api/budget/expense/${expenseId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(false),
    });
  },

  getExpenseList: async (budgetId: number): Promise<any[]> => {
    return request(`/api/budget/expense/list/${budgetId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
  },
};
