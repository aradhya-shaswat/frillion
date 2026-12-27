import type { JudgeErrorCode } from "../types";

export class AIProviderError extends Error {
  readonly code: JudgeErrorCode;
  readonly status?: number;
  readonly retryable: boolean;
  readonly retryAfterMs?: number;

  constructor(params: {
    code: JudgeErrorCode;
    message: string;
    status?: number;
    retryable?: boolean;
    retryAfterMs?: number;
  }) {
    super(params.message);
    this.name = "AIProviderError";
    this.code = params.code;
    this.status = params.status;
    this.retryable = params.retryable ?? false;
    this.retryAfterMs = params.retryAfterMs;
  }
}

export function mapHttpStatusToError(
  status: number,
  bodyText: string,
  retryAfterHeader?: string | null,
): AIProviderError {
  const snippet = bodyText.slice(0, 240).replace(/\s+/g, " ").trim();
  const retryAfterSec = retryAfterHeader ? Number.parseFloat(retryAfterHeader) : NaN;
  const retryAfterMs =
    Number.isFinite(retryAfterSec) && retryAfterSec > 0
      ? Math.min(Math.round(retryAfterSec * 1000), 10_000)
      : undefined;

  switch (status) {
    case 400:
      return new AIProviderError({
        code: "invalid_request",
        status,
        retryable: false,
        message: `AI provider rejected the request (400). ${snippet}`,
      });
    case 401:
      return new AIProviderError({
        code: "auth_error",
        status,
        retryable: false,
        message: "AI provider authentication failed (401). Check your API key.",
      });
    case 402:
      return new AIProviderError({
        code: "quota_exhausted",
        status,
        retryable: false,
        message: "AI provider spending limit or quota exhausted (402).",
      });
    case 403:
      return new AIProviderError({
        code: "forbidden",
        status,
        retryable: false,
        message: "AI provider denied access (403). Check usage policy or permissions.",
      });
    case 429:
      return new AIProviderError({
        code: "rate_limited",
        status,
        retryable: true,
        retryAfterMs,
        message: "AI provider rate limit reached (429). Please retry shortly.",
      });
    default:
      return new AIProviderError({
        code: status >= 500 ? "network_error" : "invalid_request",
        status,
        retryable: status >= 500,
        message: `AI provider error (${status}). ${snippet}`,
      });
  }
}

export function userMessageForErrorCode(code: JudgeErrorCode | undefined): string {
  switch (code) {
    case "provider_unconfigured":
      return "Live AI judge is not configured yet. Set JUDGE_AI_API_KEY (or explicitly opt in) to score open-ended answers.";
    case "quota_exhausted":
      return "AI judge quota / spending limit reached (402). No fabricated points awarded — try again later.";
    case "rate_limited":
      return "AI referee is busy (429 rate limit). Your timer paused safely — try submitting again.";
    case "auth_error":
      return "AI judge authentication failed (401). Check server API key settings.";
    case "forbidden":
      return "AI judge request blocked by provider policy (403).";
    case "timeout":
      return "AI referee timed out before responding. Retry your shot.";
    case "malformed_response":
      return "AI referee returned an unreadable ruling. Retry your shot.";
    case "empty_answer":
      return "Type a footballer, club, manager, or nation first.";
    case "low_confidence":
      return "The AI referee could not verify that answer with enough confidence. Try another pick or rephrase.";
    default:
      return "Could not verify that answer right now. No points were lost — retry your shot.";
  }
}
