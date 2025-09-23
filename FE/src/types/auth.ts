// // FE/src/types/auth.ts

// /** ---------- API 레벨 (서버 통신) ---------- **/
// export interface SignupPayload {
//   email: string;
//   nickname: string;
//   password: string;
// }

// export interface SignupResponse {
//   userId: string;
//   token: string;
// }

// export interface ApiError {
//   message: string;
//   code?: string;
// }

// /** ---------- 폼/클라이언트 레벨 ---------- **/
// /**
//  * 기존 회원가입 폼에서 쓰던 필드.
//  * - 서버와 1:1로 매핑되지 않아도 됨(클라이언트 전용)
//  */
// export interface SignupFormData {
//   name: string;
//   email: string;
//   password: string;
//   phone?: string;
//   birthDate?: string;
// }

// /**
//  * 가입 전 체크리스트(웨딩 선호/정보) 데이터
//  * - SignupChecklist → SignupModal로 전달
//  */
// export interface ChecklistData {
//   weddingDate: string;          // "YYYY-MM-DD"
//   budget: string;               // 예: "5000-7000만원"
//   guestCount: string;           // 예: "100-200명"
//   venue: string;                // 예: "호텔 웨딩홀"
//   style: string;                // 예: "로맨틱"
//   priorities: string[];         // 예: ["사진/영상","음식","장소"]
// }

// /**
//  * SignupModal이 최종 제출하는 데이터
//  * - 기본 개인정보 + 확인 비밀번호 + 파트너 이름 + 체크리스트 포함
//  * - 실제 서버 보낼 땐 SignupPayload로 변환(매핑)해서 사용
//  */
// export interface SignupData {
//   name: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
//   phone: string;
//   partnerName?: string;  // optional로 통일
//   checklistData: ChecklistData;
// }


/** ---------- API 레벨 (서버 통신) ---------- **/
export interface SignupPayload {
  email: string;
  password: string;
  name: string;  // API 명세에 맞게 수정
  inviteCode?: string;  // nullable이므로 optional
  selectedCategories?: number[];  // nullable이므로 optional
}

export interface SignupResponse {
  message: string;
  data: {
    id: number;
    email: string;
    name: string;
  };
}

export interface ApiError {
  status: string;  // "400 BAD_REQUEST" 형태
  code: string;    // "4001", "4002" 등
  message: string;
  result: null;
}

/** ---------- 폼/클라이언트 레벨 ---------- **/
/**
 * 회원가입 폼 데이터
 * - UI에서 사용자가 입력하는 필드들
 */
export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  inviteCode?: string;  // 초대코드는 선택사항
}

/**
 * 온보딩 체크리스트 데이터 (기존 명세와 다른 구조였다면 수정)
 * - 현재는 카테고리 선택만 있음
 */
export interface ChecklistData {
  selectedCategories: number[];  // [1, 2, 3] 형태
}

/**
 * 테마 선택 데이터 (로컬에만 저장)
 */
export interface ThemeData {
  selectedTheme: 'bright_day' | 'dark_night' | 'outdoor_wedding';
}

/**
 * 회원가입 시 최종 제출 데이터
 * - 폼 데이터 + 체크리스트 데이터
 */
export interface SignupData extends SignupFormData {
  checklistData?: ChecklistData;
}