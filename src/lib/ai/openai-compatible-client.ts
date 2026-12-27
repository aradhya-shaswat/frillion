import { AIProviderError, mapHttpStatusToError } from "./errors";
import {
  ConcurrencyLimiter,
  recordProviderFailure,
  recordProviderSuccess,
  withRetryAndTimeout,
} from "./reliability";
import type { AIProviderClient, CompletionRequest, CompletionResult } from "./types";

export class OpenAICompatibleClient implements AIProviderClient {
  readonly name: string;
  readonly model: string;
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly timeoutMs: number;
  private readonly maxRetries: number;
  private readonly limiter: ConcurrencyLimiter;

  constructor(params: {
    name: string;
    baseUrl: string;
    apiKey: string;
    model: string;
    timeoutMs?: number;
    maxRetries?: number;
    maxConcurrency?: number;
  }) {
    this.name = params.name;
    this.baseUrl = params.baseUrl.replace(/\/+$/, "");
    this.apiKey = params.apiKey.trim();
    this.model = params.model.trim();
    this.timeoutMs =
      params.timeoutMs ?? (Number(process.env.AI_REQUEST_TIMEOUT_MS) || 12_000);
    this.maxRetries =
      params.maxRetries ?? Math.min(3, Math.max(0, Number(process.env.AI_MAX_RETRIES) || 2));
    this.limiter = new ConcurrencyLimiter(
      params.maxConcurrency ?? Math.max(1, Number(process.env.AI_MAX_CONCURRENCY) || 4),
    );
  }

  get isConfigured(): boolean {
    return this.apiKey.length > 0 && this.baseUrl.length > 0 && this.model.length > 0;
  }

  async complete(request: CompletionRequest): Promise<CompletionResult> {
    if (!this.isConfigured) {
      throw new AIProviderError({
        code: "provider_unconfigured",
        retryable: false,
        message: `${this.name} is not configured.`,
      });
    }

    return this.limiter.run(async () => {
      try {
        const result = await withRetryAndTimeout<CompletionResult>({
          timeoutMs: this.timeoutMs,
          maxRetries: this.maxRetries,
          task: async (signal) => {
            const payload: Record<string, unknown> = {
              model: this.model,
              messages: request.messages,
              temperature: request.temperature ?? 0.2,
              max_tokens: request.maxTokens ?? 900,
            };

            if (request.jsonMode) {
              payload.response_format = { type: "json_object" };
            }

            const response = await fetch(`${this.baseUrl}/chat/completions`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${this.apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
              signal,
            });

            if (!response.ok) {
              const text = await response.text().catch(() => "");
              throw mapHttpStatusToError(
                response.status,
                text,
                response.headers.get("retry-after"),
              );
            }

            const data = (await response.json()) as {
              model?: string;
              choices?: { message?: { content?: string | null } }[];
              usage?: {
                prompt_tokens?: number;
                completion_tokens?: number;
                total_tokens?: number;
              };
            };

            const content = data.choices?.[0]?.message?.content;
            if (typeof content !== "string" || content.trim().length === 0) {
              throw new AIProviderError({
                code: "malformed_response",
                retryable: false,
                message: `${this.name} returned an empty message payload.`,
              });
            }

            return {
              content,
              model: data.model ?? this.model,
              usage: data.usage
                ? {
                    promptTokens: data.usage.prompt_tokens,
                    completionTokens: data.usage.completion_tokens,
                    totalTokens: data.usage.total_tokens,
                  }
                : undefined,
            };
          },
        });

        recordProviderSuccess(this.name);
        return result;
      } catch (err) {
        if (err instanceof AIProviderError) {
          recordProviderFailure(this.name, err);
          throw err;
        }
        const wrapped = new AIProviderError({
          code: "network_error",
          retryable: false,
          message: err instanceof Error ? err.message : "Unknown AI provider error.",
        });
        recordProviderFailure(this.name, wrapped);
        throw wrapped;
      }
    });
  }
}
