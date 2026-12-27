import type { CategoryId, GeneratedQuestion } from "../types";
import { AIProviderError } from "./errors";
import { parseGeneratedQuestions } from "./json-parser";
import { OpenAICompatibleClient } from "./openai-compatible-client";
import { buildGenerationMessages } from "./prompt-builder";
import type { QuestionGeneratorProvider } from "./types";

export const DEFAULT_HACKCLUB_BASE_URL = "https://ai.hackclub.com/proxy/v1";
export const DEFAULT_HACKCLUB_MODEL = "qwen/qwen3-32b";

export function getHackClubConfig() {
  return {
    apiKey: process.env.HACKCLUB_AI_API_KEY?.trim() ?? "",
    baseUrl: process.env.HACKCLUB_AI_BASE_URL?.trim() || DEFAULT_HACKCLUB_BASE_URL,
    model: process.env.HACKCLUB_AI_MODEL?.trim() || DEFAULT_HACKCLUB_MODEL,
  };
}

/**
 * Private, OWNER-ONLY question-generation adapter backed by Hack Club AI.
 * Strictly intended for owner batch-generation workflows (scripts/generate-questions.ts
 * and FRILLION_OWNER_SECRET-protected /api/admin/generate), never as a public AI proxy.
 */
export class HackClubQuestionGenerator implements QuestionGeneratorProvider {
  readonly name = "hackclub-ai-generator";
  readonly model: string;
  private readonly client: OpenAICompatibleClient;

  constructor(override?: { apiKey?: string; baseUrl?: string; model?: string }) {
    const env = getHackClubConfig();
    const apiKey = override?.apiKey ?? env.apiKey;
    const baseUrl = override?.baseUrl ?? env.baseUrl;
    this.model = override?.model ?? env.model;

    this.client = new OpenAICompatibleClient({
      name: this.name,
      apiKey,
      baseUrl,
      model: this.model,
      timeoutMs: 25_000,
      maxRetries: 2,
      maxConcurrency: 2,
    });
  }

  get isConfigured(): boolean {
    return this.client.isConfigured;
  }

  async generateBatch(params: {
    category: CategoryId;
    count: number;
    existingPrompts: string[];
  }): Promise<GeneratedQuestion[]> {
    if (!this.isConfigured) {
      throw new AIProviderError({
        code: "provider_unconfigured",
        message: "HACKCLUB_AI_API_KEY is not configured for private batch question generation.",
      });
    }

    const messages = buildGenerationMessages(params);
    const completion = await this.client.complete({
      messages,
      temperature: 0.75,
      maxTokens: 2800,
      jsonMode: false, // Some open-source OpenRouter/Hack Club models perform more reliably without strict response_format
    });

    return parseGeneratedQuestions(completion.content, params.category, "hackclub-ai");
  }
}
