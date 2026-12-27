import { normalizeAnswer } from "../normalize";
import { MATCH_QUESTION_COUNT, type CategoryId, type GeneratedQuestion } from "../types";
import { AIProviderError } from "./errors";
import { HackClubQuestionGenerator } from "./hackclub-generator";
import {
  getQuestionsByCategory,
  saveGeneratedQuestions,
} from "./question-store";
import type { QuestionGeneratorProvider } from "./types";

export const LOW_POOL_THRESHOLD = 10;

export type GenerateBatchResult = {
  category: CategoryId;
  requested: number;
  generatedCount: number;
  addedCount: number;
  skippedDuplicates: number;
  poolSizeAfter: number;
  persistedToDisk: boolean;
  questions: GeneratedQuestion[];
  fallbackUsed: boolean;
  errorMessage?: string;
};

/**
 * Generates a fresh deduplicated batch of open-ended football prompts via the
 * private owner-only QuestionGeneratorProvider (Hack Club AI by default).
 * Degrades gracefully when unconfigured or out of quota.
 */
export async function generateQuestionBatch(params: {
  category: CategoryId;
  count?: number;
  provider?: QuestionGeneratorProvider;
  persist?: boolean;
}): Promise<GenerateBatchResult> {
  const {
    category,
    count = MATCH_QUESTION_COUNT,
    provider = new HackClubQuestionGenerator(),
    persist = true,
  } = params;

  const existing = getQuestionsByCategory(category);
  const existingPrompts = existing.map((q) => q.prompt);

  if (!provider.isConfigured) {
    return {
      category,
      requested: count,
      generatedCount: 0,
      addedCount: 0,
      skippedDuplicates: 0,
      poolSizeAfter: existing.length,
      persistedToDisk: false,
      questions: [],
      fallbackUsed: true,
      errorMessage: "HACKCLUB_AI_API_KEY is not configured; using existing question pool.",
    };
  }

  try {
    const rawBatch = await provider.generateBatch({
      category,
      count,
      existingPrompts,
    });

    // Intra-batch deduplication
    const seen = new Set<string>(
      existingPrompts.map((p) => normalizeAnswer(p)),
    );
    const uniqueNew: GeneratedQuestion[] = [];
    for (const q of rawBatch) {
      const key = normalizeAnswer(q.prompt);
      if (seen.has(key)) continue;
      seen.add(key);
      uniqueNew.push({ ...q, category });
    }

    if (!persist) {
      return {
        category,
        requested: count,
        generatedCount: rawBatch.length,
        addedCount: uniqueNew.length,
        skippedDuplicates: rawBatch.length - uniqueNew.length,
        poolSizeAfter: existing.length + uniqueNew.length,
        persistedToDisk: false,
        questions: uniqueNew,
        fallbackUsed: false,
      };
    }

    const saved = saveGeneratedQuestions(uniqueNew);
    return {
      category,
      requested: count,
      generatedCount: rawBatch.length,
      addedCount: saved.added.length,
      skippedDuplicates: saved.skippedDuplicates + (rawBatch.length - uniqueNew.length),
      poolSizeAfter: getQuestionsByCategory(category).length,
      persistedToDisk: saved.persistedToDisk,
      questions: saved.added,
      fallbackUsed: false,
    };
  } catch (err) {
    const message =
      err instanceof AIProviderError
        ? err.message
        : err instanceof Error
          ? err.message
          : "Question generation failed.";

    return {
      category,
      requested: count,
      generatedCount: 0,
      addedCount: 0,
      skippedDuplicates: 0,
      poolSizeAfter: existing.length,
      persistedToDisk: false,
      questions: [],
      fallbackUsed: true,
      errorMessage: message,
    };
  }
}

export function isPoolLow(category: CategoryId, unseenCount?: number): boolean {
  const poolSize = unseenCount ?? getQuestionsByCategory(category).length;
  return poolSize < LOW_POOL_THRESHOLD;
}
