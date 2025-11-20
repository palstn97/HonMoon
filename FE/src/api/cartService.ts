import apiClient from './apiClient';

// 장바구니 아이템 타입 (API 응답 구조에 맞춤)
export interface CartItem {
  id: number;
  shop_id: number;
  memo: string | null;
  type: 'WEDDING' | 'STUDIO' | 'DRESS' | 'MAKEUP';
  name: string;
  price: number;
  information: string;
}

// 내 장바구니 조회 API 응답 타입 (선택한 업체 + 직접 등록한 업체)
export interface MyCartItem {
  id: number;
  isSelf: boolean; // false: 기존 업체 선택, true: 직접 등록한 업체
  name: string;
  type: 'WEDDING' | 'STUDIO' | 'DRESS' | 'MAKEUP' | 'ETC';
  price: number;
  memo: string | null;
  // 백엔드가 isSelf=false 항목에 대해 shopId(또는 shop_id)를 내려줘야 프론트가 정확히 매핑 가능
  // cart.id가 아니라 shop.id로 매핑해야 하므로 둘 다 허용(스네이크/카멜)하고 우선 사용
  shopId?: number;
  shop_id?: number;
}

/**
 * 업체를 장바구니에 추가하는 API 함수
 * @param vendorId 추가할 업체의 ID
 * @returns 추가 후 전체 장바구니 목록
 */
export const addToCart = async (vendorId: number): Promise<CartItem[]> => {
  try {
    const response = await apiClient.post<CartItem[]>(`/api/vendors/${vendorId}/shortlist`);
    console.log(`업체 ${vendorId}를 장바구니에 추가했습니다.`);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 400) {
      throw new Error('이미 추가된 업체입니다.');
    }
    console.error('장바구니 추가 중 오류가 발생했습니다:', error);
    throw new Error('장바구니 추가에 실패했습니다.');
  }
};

/**
 * 업체를 장바구니에서 삭제하는 API 함수
 * @param vendorId 삭제할 업체의 ID
 * @returns 삭제 후 전체 장바구니 목록
 */
export const removeFromCart = async (vendorId: number): Promise<CartItem[]> => {
  try {
    const response = await apiClient.delete<CartItem[]>(`/api/vendors/${vendorId}/shortlist`);
    console.log(`업체 ${vendorId}를 장바구니에서 삭제했습니다.`);
    return response.data;
  } catch (error: any) {
    console.error(`장바구니 삭제 중 오류가 발생했습니다 (업체 ID: ${vendorId}):`, error);
    
    if (error.response?.status === 400) {
      throw new Error('선택 목록에 없는 업체입니다.');
    } else if (error.response?.status === 500) {
      // 서버 에러의 경우 더 구체적인 메시지
      throw new Error('서버에서 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    }
    
    throw new Error('장바구니 삭제에 실패했습니다.');
  }
};

/**
 * 내 장바구니 목록을 조회하는 API 함수 (선택한 업체 + 직접 등록한 업체)
 * @returns 내 장바구니 전체 목록
 */
export const getMyCartItems = async (): Promise<MyCartItem[]> => {
  try {
    const response = await apiClient.get<MyCartItem[]>('/api/vendors/mine');
    console.log('내 장바구니 목록을 조회했습니다:', response.data);
    return response.data;
  } catch (error) {
    console.error('장바구니 조회 중 오류가 발생했습니다:', error);
    throw new Error('장바구니 조회에 실패했습니다.');
  }
};
