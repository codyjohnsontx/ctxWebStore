import { env } from "./env.js";

type TurnstileResponse = {
  success: boolean;
  "error-codes"?: string[];
};

export const verifyTurnstileToken = async (token?: string): Promise<boolean> => {
  if (!env.TURNSTILE_SECRET_KEY) {
    return true;
  }

  if (!token) {
    return false;
  }

  const payload = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token
  });

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: payload
  });

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as TurnstileResponse;
  return result.success;
};
