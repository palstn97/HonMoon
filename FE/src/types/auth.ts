// FE/src/types/auth.ts

/** ---------- API 레벨 (서버 통신) ---------- **/
export interface SignupPayload {
  email: string;
  nickname: string;
  password: string;
}

export interface SignupResponse {
  userId: string;
  token: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

/** ---------- 폼/클라이언트 레벨 ---------- **/
/**
 * 기존 회원가입 폼에서 쓰던 필드.
 * - 서버와 1:1로 매핑되지 않아도 됨(클라이언트 전용)
 */
export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  phone?: string;
  birthDate?: string;
}

/**
 * 가입 전 체크리스트(웨딩 선호/정보) 데이터
 * - SignupChecklist → SignupModal로 전달
 */
export interface ChecklistData {
  weddingDate: string;          // "YYYY-MM-DD"
  budget: string;               // 예: "5000-7000만원"
  guestCount: string;           // 예: "100-200명"
  venue: string;                // 예: "호텔 웨딩홀"
  style: string;                // 예: "로맨틱"
  priorities: string[];         // 예: ["사진/영상","음식","장소"]
}

/**
 * SignupModal이 최종 제출하는 데이터
 * - 기본 개인정보 + 확인 비밀번호 + 파트너 이름 + 체크리스트 포함
 * - 실제 서버 보낼 땐 SignupPayload로 변환(매핑)해서 사용
 */
export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  partnerName?: string;  // optional로 통일
  checklistData: ChecklistData;
}
