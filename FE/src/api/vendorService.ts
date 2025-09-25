import apiClient from './apiClient';

// API 응답 데이터의 타입 정의
export interface ApiVendor {
  id: number;
  type: 'WEDDING' | 'STUDIO' | 'DRESS' | 'MAKEUP';
  name: string;
  price: number;
  information: string;
}

// Axios 인스턴스 생성

/**
 * 모든 업체 목록을 가져오는 API 함수
 */
export const getVendors = async (): Promise<ApiVendor[]> => {
  try {
    const response = await apiClient.get<ApiVendor[]>('/api/vendors');
    return response.data;
  } catch (error) {
    console.error('업체 목록을 가져오는 중 오류가 발생했습니다:', error);
    // 실제 프로덕션에서는 에러 로깅 및 사용자에게 보여줄 에러 처리 로직이 필요합니다.
    return []; // 에러 발생 시 빈 배열 반환
  }
};
