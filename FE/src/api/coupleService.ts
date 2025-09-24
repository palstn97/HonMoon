// src/api/coupleService.ts
import type { 
  InviteCodeResponse, 
  AcceptInviteResponse,
  GetCoupleInfoResponse,
  DisconnectCoupleResponse 
} from '../types/couple';

// API Base URL - 백엔드 서버 포트 8081
const API_BASE_URL = 'http://localhost:8081';

// 인증 토큰 가져오기
const getAuthToken = (): string | null => {
  return localStorage.getItem('token');
};

// 공통 헤더 생성
const getHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// API 에러 처리 함수
const handleApiError = async (response: Response): Promise<never> => {
  let errorMessage = '요청에 실패했습니다.';
  
  try {
    const errorData = await response.json();
    errorMessage = errorData.message || errorMessage;
  } catch {
    // JSON 파싱 실패 시 기본 메시지 사용
  }
  
  throw new Error(errorMessage);
};

/**
 * 커플 연동 초대 코드 생성
 * POST /api/couple/invite
 */
export const generateInviteCode = async (email: string): Promise<InviteCodeResponse> => {
  const request = { email };
  
  const response = await fetch(`${API_BASE_URL}/api/couple/invite`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  return response.json();
};

/**
 * 커플 연동 초대 수락
 * POST /api/couple/invite/accept/{inviteCode}
 */
export const acceptInvite = async (inviteCode: string, email: string): Promise<AcceptInviteResponse> => {
  const request = { email };
  
  const response = await fetch(`${API_BASE_URL}/api/couple/invite/accept/${inviteCode}`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  return response.json();
};

/**
 * 현재 사용자의 커플 정보 조회
 * GET /api/couple/info (가정)
 */
export const getCoupleInfo = async (): Promise<GetCoupleInfoResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/couple/info`, {
    method: 'GET',
    headers: getHeaders(),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  return response.json();
};

/**
 * 커플 연동 해제
 * DELETE /api/couple/disconnect (가정)
 */
export const disconnectCouple = async (): Promise<DisconnectCoupleResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/couple/disconnect`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  return response.json();
};

/**
 * 초대 코드 유효성 검증
 * GET /api/couple/invite/validate/{inviteCode} (가정)
 */
export const validateInviteCode = async (inviteCode: string): Promise<{ isValid: boolean; message: string }> => {
  const response = await fetch(`${API_BASE_URL}/api/couple/invite/validate/${inviteCode}`, {
    method: 'GET',
    headers: getHeaders(),
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  return response.json();
};

// 편의 함수들
export const coupleService = {
  generateInviteCode,
  acceptInvite,
  getCoupleInfo,
  disconnectCouple,
  validateInviteCode,
};