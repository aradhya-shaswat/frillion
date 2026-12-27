import type {
  AnswerEvaluation,
  GeneratedQuestion,
  RuntimeProviderStatus,
} from "../types";
import { EVALUATION_VERSION } from "../types";
import { getEvaluationCacheSize } from "./cache";
import { AIProviderError, userMessageForErrorCode } from "./errors";
import { getHackClubConfig } from "./hackclub-generator";
import { parseAnswerEvaluation } from "./json-parser";
import { OpenAICompatibleClient } from "./openai-compatible-client";
import { buildEvaluationMessages } from "./prompt-builder";
import { getVerifiedFallbackCount } from "./question-store";
import { getProviderHealth } from "./reliability";
import type { RuntimeJudgeProvider } from "./types";

/**
 * OpenAI-compatible runtime answer-judging adapter for public player-facing evaluation.
 */
export class OpenAICompatibleJudge implements RuntimeJudgeProvider {
  readonly name: string;
  readonly model: string;
  readonly policyNote: string;
  private readonly client: OpenAICompatibleClient;

  constructor(params: {
    name: string;
    apiKey: string;
    baseUrl: string;
    model: string;
    policyNote: string;
  }) {
    this.name = params.name;
    this.model = params.model;
    this.policyNote = params.policyNote;
    this.client = new OpenAICompatibleClient({
      name: params.name,
      apiKey: params.apiKey,
      baseUrl: params.baseUrl,
      model: params.model,
      timeoutMs: Number(process.env.AI_REQUEST_TIMEOUT_MS) || 15_000,
      maxRetries: Math.min(2, Math.max(0, Number(process.env.AI_MAX_RETRIES) || 1)),
      maxConcurrency: Math.max(1, Number(process.env.AI_MAX_CONCURRENCY) || 4),
    });
  }

  get isConfigured(): boolean {
    return this.client.isConfigured;
  }

  async evaluateAnswer(params: {
    question: GeneratedQuestion;
    rawAnswer: string;
    rejectedBefore: string[];
  }): Promise<AnswerEvaluation> {
    if (!this.isConfigured) {
      return {
        verdict: "uncertain",
        canonicalAnswer: null,
        categoryMatch: false,
        factualConfidence: 0,
        rarityScore: null,
        depthGained: null,
        rarityTier: null,
        rarityTierId: null,
        explanation: userMessageForErrorCode("provider_unconfigured"),
        evidence: [],
        source: "none",
        errorCode: "provider_unconfigured",
        evaluationVersion: EVALUATION_VERSION,
      };
    }

    const isQwen = this.model.toLowerCase().includes("qwen");
    const rawMessages = buildEvaluationMessages(params);
    const messages = isQwen
      ? [
          { role: "system" as const, content: `/no_think\n${rawMessages[0].content}` },
          ...rawMessages.slice(1),
        ]
      : rawMessages;

    const result = await this.client.complete({
      messages,
      temperature: 0.1,
      maxTokens: 1500,
      jsonMode: false,
    });

    return parseAnswerEvaluation(result.content);
  }
}

/**
 * Safe unconfigured judge that honestly declines to fabricate scores when no
 * public end-user judging provider is configured.
 */
export class UnconfiguredRuntimeJudge implements RuntimeJudgeProvider {
  readonly name = "unconfigured";
  readonly model = null;
  readonly isConfigured = false;
  readonly policyNote =
    "No public runtime judge configured. Set JUDGE_AI_API_KEY + JUDGE_AI_BASE_URL + JUDGE_AI_MODEL. Hack Club AI stays restricted to private owner-only content generation unless ALLOW_HACKCLUB_RUNTIME_JUDGING=true.";

  async evaluateAnswer(): Promise<AnswerEvaluation> {
    throw new AIProviderError({
      code: "provider_unconfigured",
      retryable: false,
      message: userMessageForErrorCode("provider_unconfigured"),
    });
  }
}

/**
 * Resolves the active runtime judging provider while strictly enforcing usage policy:
 * 1. Dedicated public judge (`JUDGE_AI_API_KEY` + `JUDGE_AI_BASE_URL` + `JUDGE_AI_MODEL`) wins.
 * 2. Hack Club AI is ONLY permitted for runtime judging when `ALLOW_HACKCLUB_RUNTIME_JUDGING=true`
 *    is explicitly set (confirming explicit permission for the target user population).
 * 3. Otherwise returns `UnconfiguredRuntimeJudge` (zero fabricated scores).
 */
export function resolveRuntimeJudge(): RuntimeJudgeProvider {
  const judgeKey = process.env.JUDGE_AI_API_KEY?.trim() ?? "";
  const judgeBaseUrl = process.env.JUDGE_AI_BASE_URL?.trim() || "https://api.openai.com/v1";
  const judgeModel = process.env.JUDGE_AI_MODEL?.trim() || "gpt-4o-mini";

  if (judgeKey.length > 0) {
    return new OpenAICompatibleJudge({
      name: "runtime-judge-openai-compatible",
      apiKey: judgeKey,
      baseUrl: judgeBaseUrl,
      model: judgeModel,
      policyNote: "Dedicated public OpenAI-compatible runtime judging provider.",
    });
  }

  const allowHackClubRuntime = process.env.ALLOW_HACKCLUB_RUNTIME_JUDGING === "true";
  const hc = getHackClubConfig();
  if (allowHackClubRuntime && hc.apiKey.length > 0) {
    return new OpenAICompatibleJudge({
      name: "runtime-judge-hackclub-opt-in",
      apiKey: hc.apiKey,
      baseUrl: hc.baseUrl,
      model: hc.model,
      policyNote:
        "Hack Club AI runtime judging explicitly opted in via ALLOW_HACKCLUB_RUNTIME_JUDGING=true.",
    });
  }

  return new UnconfiguredRuntimeJudge();
}

export function getRuntimeProviderStatus(
  judgeOverride?: RuntimeJudgeProvider,
): RuntimeProviderStatus {
  const judge = judgeOverride ?? resolveRuntimeJudge();
  const hc = getHackClubConfig();
  const health = getProviderHealth(judge.name);

  return {
    judgeConfigured: judge.isConfigured,
    judgeProviderName: judge.name,
    judgeModel: judge.model,
    judgePolicyNote: judge.policyNote,
    generatorConfigured: hc.apiKey.length > 0,
    generatorModel: hc.apiKey.length > 0 ? hc.model : null,
    healthy: judge.isConfigured ? health.healthy : false,
    degradedReason: judge.isConfigured ? health.lastErrorCode : "provider_unconfigured",
    cacheSize: getEvaluationCacheSize(),
    verifiedFallbackCount: getVerifiedFallbackCount(),
  };
}
