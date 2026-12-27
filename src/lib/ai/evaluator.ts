import { buildNormalizedVariants, normalizeAnswer } from "../normalize";
import { depthFromScore, getRarityTierById } from "../rarity";
import {
  EVALUATION_VERSION,
  type AnswerEvaluation,
  type CuratedAnswer,
  type GeneratedQuestion,
} from "../types";
import {
  buildEvalCacheKey,
  getCachedEvaluation,
  setCachedEvaluation,
} from "./cache";
import { AIProviderError, userMessageForErrorCode } from "./errors";
import { recordVerifiedFallbackAnswer } from "./question-store";
import { dedupeInFlight } from "./reliability";
import { resolveRuntimeJudge } from "./runtime-judge";
import type { RuntimeJudgeProvider } from "./types";

/**
 * Exact post-normalisation match against the question's stable curated answer set.
 * Deterministic 0ms scoring — avoids LLM rarity drift.
 */
export function matchCuratedAnswer(
  question: GeneratedQuestion,
  rawInput: string,
): CuratedAnswer | null {
  const answers = question.curatedAnswers;
  if (!answers || answers.length === 0) return null;

  const inputVariants = new Set(buildNormalizedVariants(rawInput));
  if (inputVariants.size === 0) return null;

  // Canonical pass first
  for (const candidate of answers) {
    const canonVariants = buildNormalizedVariants(candidate.canonicalName);
    if (canonVariants.some((v) => inputVariants.has(v))) {
      return candidate;
    }
  }

  // Curated aliases pass
  for (const candidate of answers) {
    for (const alias of candidate.aliases) {
      const aliasVariants = buildNormalizedVariants(alias);
      if (aliasVariants.some((v) => inputVariants.has(v))) {
        return candidate;
      }
    }
  }

  return null;
}

/**
 * Evaluates a dive answer using Frillion's hybrid stability-first architecture:
 * 1. Empty check (no penalty, no AI call).
 * 2. Curated answer set exact match (instant, deterministic fixed tier & One in a Frillion crown jewel).
 * 3. Persistent verified cache (`questionId::normalized::EVALUATION_VERSION`).
 * 4. Controlled AI verification fallback (only when not in curated set or cache; newly verified
 *    valid answers are saved persistently so future players get the exact same tier & depth).
 */
export async function evaluateOpenEndedAnswer(params: {
  question: GeneratedQuestion;
  rawAnswer: string;
  rejectedBefore?: string[];
  judge?: RuntimeJudgeProvider;
  skipCache?: boolean;
}): Promise<AnswerEvaluation> {
  const {
    question,
    rawAnswer,
    rejectedBefore = [],
    judge = resolveRuntimeJudge(),
    skipCache = false,
  } = params;

  const cleaned = rawAnswer.trim().slice(0, 120);
  const normalized = normalizeAnswer(cleaned);

  if (!normalized) {
    return {
      verdict: "uncertain",
      canonicalAnswer: null,
      categoryMatch: false,
      factualConfidence: 0,
      rarityScore: null,
      depthGained: null,
      rarityTier: null,
      rarityTierId: null,
      explanation: userMessageForErrorCode("empty_answer"),
      evidence: [],
      source: "none",
      errorCode: "empty_answer",
      evaluationVersion: EVALUATION_VERSION,
    };
  }

  // 1. Stable curated answer-set lookup (instant, zero drift!)
  const curated = matchCuratedAnswer(question, cleaned);
  if (curated) {
    const tier = getRarityTierById(curated.tierId)!;
    return {
      verdict: "accepted",
      canonicalAnswer: curated.canonicalName,
      categoryMatch: true,
      factualConfidence: 1,
      rarityScore: tier.score,
      depthGained: depthFromScore(tier.score),
      rarityTier: tier.label,
      rarityTierId: tier.id,
      explanation: curated.note ? `${curated.note} ${curated.evidence}` : curated.evidence,
      evidence: [curated.evidence],
      source: "curated",
      fromCache: false,
      evaluationVersion: EVALUATION_VERSION,
    };
  }

  // 2. Consistent verified cache lookup
  if (!skipCache) {
    const cached = getCachedEvaluation(question.id, cleaned, EVALUATION_VERSION);
    if (cached) {
      return {
        ...cached,
        depthGained:
          cached.verdict === "accepted" && cached.rarityScore !== null
            ? depthFromScore(cached.rarityScore)
            : null,
        source: "cache",
        fromCache: true,
      };
    }
  }

  // 3. Controlled AI verification fallback (only for valid entities outside curated set!)
  const dedupeKey = buildEvalCacheKey(question.id, cleaned, EVALUATION_VERSION);

  return dedupeInFlight(dedupeKey, async () => {
    try {
      const evaluation = await judge.evaluateAnswer({
        question,
        rawAnswer: cleaned,
        rejectedBefore,
      });

      // If AI resolves to a canonical answer that IS already in the curated set, snap to curated!
      if (evaluation.canonicalAnswer) {
        const canonCurated = matchCuratedAnswer(question, evaluation.canonicalAnswer);
        if (canonCurated) {
          const tier = getRarityTierById(canonCurated.tierId)!;
          const snappedEval: AnswerEvaluation = {
            verdict: "accepted",
            canonicalAnswer: canonCurated.canonicalName,
            categoryMatch: true,
            factualConfidence: 1,
            rarityScore: tier.score,
            depthGained: depthFromScore(tier.score),
            rarityTier: tier.label,
            rarityTierId: tier.id,
            explanation: canonCurated.note
              ? `${canonCurated.note} ${canonCurated.evidence}`
              : canonCurated.evidence,
            evidence: [canonCurated.evidence],
            source: "curated",
            fromCache: false,
            evaluationVersion: EVALUATION_VERSION,
          };
          if (!skipCache) {
            setCachedEvaluation(question.id, cleaned, snappedEval, EVALUATION_VERSION);
          }
          return snappedEval;
        }
      }

      // Exhaustive closed-set safeguard: prevent LLM hallucinations (e.g. West Brom in 1992-93)
      // while still allowing typo/nickname resolution that snaps onto a curated entry above.
      if (question.exhaustive && evaluation.verdict === "accepted") {
        const rejectedEval: AnswerEvaluation = {
          verdict: "rejected",
          canonicalAnswer: null,
          categoryMatch: false,
          factualConfidence: 0.99,
          rarityScore: null,
          depthGained: null,
          rarityTier: null,
          rarityTierId: null,
          explanation: `"${cleaned}" is not one of the exact eligible answers for this prompt.`,
          evidence: [],
          source: "curated",
          fromCache: false,
          evaluationVersion: EVALUATION_VERSION,
        };
        if (!skipCache) {
          setCachedEvaluation(question.id, cleaned, rejectedEval, EVALUATION_VERSION);
        }
        return rejectedEval;
      }

      const normalizedEval: AnswerEvaluation = {
        ...evaluation,
        depthGained:
          evaluation.verdict === "accepted" && evaluation.rarityScore !== null
            ? depthFromScore(evaluation.rarityScore)
            : null,
        source: "ai-fallback",
      };

      if (!skipCache && normalizedEval.verdict !== "uncertain") {
        const stored = setCachedEvaluation(
          question.id,
          cleaned,
          normalizedEval,
          EVALUATION_VERSION,
        );

        // Save newly verified accepted answer for consistent future dives
        if (
          stored.verdict === "accepted" &&
          stored.canonicalAnswer &&
          stored.rarityTierId
        ) {
          recordVerifiedFallbackAnswer(question.id, {
            canonicalName: stored.canonicalAnswer,
            aliases:
              normalizeAnswer(cleaned) !== normalizeAnswer(stored.canonicalAnswer)
                ? [cleaned]
                : [],
            tierId: stored.rarityTierId,
            evidence: stored.evidence[0] ?? stored.explanation,
          });
        }

        return stored;
      }

      return normalizedEval;
    } catch (err) {
      const errorCode = err instanceof AIProviderError ? err.code : "network_error";
      return {
        verdict: "uncertain",
        canonicalAnswer: null,
        categoryMatch: false,
        factualConfidence: 0,
        rarityScore: null,
        depthGained: null,
        rarityTier: null,
        rarityTierId: null,
        explanation: userMessageForErrorCode(errorCode),
        evidence: [],
        source: "none",
        errorCode,
        evaluationVersion: EVALUATION_VERSION,
      };
    }
  });
}
