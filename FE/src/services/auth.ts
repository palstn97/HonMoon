// FE/src/services/auth.ts
export type SignUpPayload = {
  email: string;
  password: string;
  name?: string;
  phone?: string;
  // 체크리스트에서 받은 추가 정보도 포함 가능
  region?: string;
  budgetRange?: string;
  [k: string]: unknown;
};

export async function signUp(payload: SignUpPayload) {
  const res = await fetch("/api/v1/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`회원가입 실패: ${res.status} ${text}`);
  }
  // 서버 응답 예: { userId, token, ... }
  return res.json();
}
