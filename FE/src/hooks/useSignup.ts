// FE/src/hooks/useSignup.ts
import { useState } from "react";
import type { SignupPayload, SignupResponse, ApiError } from "../types/auth";

export function useSignup() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signup(payload: SignupPayload): Promise<SignupResponse> {
    setSubmitting(true);
    setError(null);
    try {

      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as ApiError;
        throw new Error(body.message || `Signup failed (${res.status})`);
      }
      return (await res.json()) as SignupResponse;
    } finally {
      setSubmitting(false);
    }
  }

  return { signup, submitting, error, setError };
}
