// types/couple.ts

// 커플 연동 초대 생성 API 응답
export interface InviteCodeResponse {
  message: string;
  data: string; // 생성된 초대코드 (예: "52W67U02")
}

// 초대 코드 생성 요청
export interface GenerateInviteRequest {
  email: string; // 초대를 생성하는 사용자의 이메일
}

// 커플 연동 초대 수락 API 요청
export interface AcceptInviteRequest {
  email: string; // 초대받는 사용자의 이메일
}

// 커플 연동 초대 수락 API 응답
export interface AcceptInviteResponse {
  message: string;
  data: null;
}