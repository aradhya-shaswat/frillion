import { AIProviderError } from "./errors";
import type { ProviderHealthSnapshot } from "./types";

const globalForReliability = globalThis as typeof globalThis & {
  __frillionInFlight?: Map<string, Promise<unknown>>;
  __frillionHealth?: Map<string, ProviderHealthSnapshot>;
};

function getInFlight(): Map<string, Promise<unknown>> {
  if (!globalForReliability.__frillionInFlight) {
    globalForReliability.__frillionInFlight = new Map();
  }
  return globalForReliability.__frillionInFlight;
}

function getHealthMap(): Map<string, ProviderHealthSnapshot> {
  if (!globalForReliability.__frillionHealth) {
    globalForReliability.__frillionHealth = new Map();
  }
  return globalForReliability.__frillionHealth;
}

export function getProviderHealth(providerName: string): ProviderHealthSnapshot {
  const existing = getHealthMap().get(providerName);
  if (existing) return existing;
  return {
    healthy: true,
    lastErrorCode: null,
    lastErrorMessage: null,
    lastErrorAt: null,
    consecutiveFailures: 0,
    lastSuccessAt: null,
  };
}

export function recordProviderSuccess(providerName: string): void {
  getHealthMap().set(providerName, {
    healthy: true,
    lastErrorCode: null,
    lastErrorMessage: null,
    lastErrorAt: null,
    consecutiveFailures: 0,
    lastSuccessAt: Date.now(),
  });
}

export function recordProviderFailure(providerName: string, err: AIProviderError): void {
  const prev = getProviderHealth(providerName);
  const failures = prev.consecutiveFailures + 1;
  getHealthMap().set(providerName, {
    healthy: failures < 3 && err.code !== "quota_exhausted" && err.code !== "auth_error",
    lastErrorCode: err.code,
    lastErrorMessage: err.message,
    lastErrorAt: Date.now(),
    consecutiveFailures: failures,
    lastSuccessAt: prev.lastSuccessAt,
  });
}

/**
 * Deduplicates identical concurrent requests by key so duplicate clicks or bursts
 * do not double-charge tokens or produce inconsistent rulings.
 */
export async function dedupeInFlight<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const inFlight = getInFlight();
  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  const promise = fn().finally(() => {
    inFlight.delete(key);
  });
  inFlight.set(key, promise);
  return promise;
}

/**
 * Lightweight concurrency semaphore to bound simultaneous AI calls.
 */
export class ConcurrencyLimiter {
  private active = 0;
  private queue: (() => void)[] = [];

  constructor(private readonly maxConcurrent: number) {}

  async run<T>(task: () => Promise<T>): Promise<T> {
    if (this.active >= this.maxConcurrent) {
      await new Promise<void>((resolve) => {
        this.queue.push(resolve);
      });
    }
    this.active += 1;
    try {
      return await task();
    } finally {
      this.active -= 1;
      const next = this.queue.shift();
      if (next) next();
    }
  }
}

export async function withRetryAndTimeout<T>(params: {
  task: (signal: AbortSignal) => Promise<T>;
  timeoutMs: number;
  maxRetries: number;
  baseDelayMs?: number;
}): Promise<T> {
  const { task, timeoutMs, maxRetries, baseDelayMs = 400 } = params;
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const result = await task(controller.signal);
      clearTimeout(timer);
      return result;
    } catch (err) {
      clearTimeout(timer);

      const normalized =
        err instanceof AIProviderError
          ? err
          : controller.signal.aborted
            ? new AIProviderError({
                code: "timeout",
                retryable: true,
                message: `AI request timed out after ${timeoutMs}ms.`,
              })
            : new AIProviderError({
                code: "network_error",
                retryable: true,
                message: err instanceof Error ? err.message : "Network error calling AI provider.",
              });

      lastError = normalized;

      if (!normalized.retryable || attempt >= maxRetries) {
        throw normalized;
      }

      const waitMs =
        normalized.retryAfterMs ?? baseDelayMs * Math.pow(2, attempt) + Math.floor(Math.random() * 120);
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new AIProviderError({ code: "network_error", message: "AI request failed." });
}
