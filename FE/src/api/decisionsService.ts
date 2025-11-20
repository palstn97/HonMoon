import apiClient from './apiClient';

export interface CreateDecisionRequest {
  checkId: number;
  vendorName: string;
}

export interface CreateDecisionResponse {
  // 백엔드 응답 스키마가 확정되지 않았다면 any로 처리
  [key: string]: any;
}

// 확정 업체 항목 타입 (GET /api/decisions/me 응답)
export interface DecisionItem {
  checkId: number;
  vendorName: string;
  vendorType: string; // 예: 'WEDDING_HALL', 'STUDIO', 'DRESS', 'MAKEUP'
  price: number | null;
  memo: string | null;
  information: string | null;
  isSelf: boolean;
}

/**
 * 최종선택(확정) API
 * POST /api/decisions
 */
export const createDecision = async (
  payload: CreateDecisionRequest,
): Promise<CreateDecisionResponse> => {
  try {
    const response = await apiClient.post<CreateDecisionResponse>(
      '/api/decisions',
      payload,
    );
    return response.data;
  } catch (error: any) {
    console.error('최종선택 요청 실패:', error);
    // 서버의 에러 메시지가 있으면 노출
    const message = error?.response?.data?.message || '최종선택에 실패했습니다.';
    throw new Error(message);
  }
};

/**
 * 내 확정(최종선택) 목록 조회
 * GET /api/decisions/me
 */
export const getMyDecisions = async (): Promise<DecisionItem[]> => {
  try {
    const response = await apiClient.get<DecisionItem[]>('/api/decisions/me');
    return response.data;
  } catch (error: any) {
    console.error('확정 목록 조회 실패:', error);
    const message = error?.response?.data?.message || '확정 목록 조회에 실패했습니다.';
    throw new Error(message);
  }
};
