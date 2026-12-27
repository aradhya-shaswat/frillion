import { depthFromScore, getRarityTierForScore, snapRarityScore } from "../rarity";
import {
  EVALUATION_VERSION,
  type AnswerEvaluation,
  type CategoryId,
  type Difficulty,
  type GeneratedQuestion,
} from "../types";
import { AIProviderError } from "./errors";

/**
 * Extracts JSON from model output, safely stripping Qwen3 <think>...</think>
 * reasoning blocks and markdown code fences.
 */
export function extractJsonFromModelText(raw: string): unknown {
  if (!raw || typeof raw !== "string") {
    throw new AIProviderError({
      code: "malformed_response",
      message: "Empty AI response.",
    });
  }

  let cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^[\s\S]*<\/think>/gi, "")
    .trim();
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    cleaned = fenceMatch[1].trim();
  }

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstObj = cleaned.indexOf("{");
    const lastObj = cleaned.lastIndexOf("}");
    if (firstObj !== -1 && lastObj > firstObj) {
      try {
        return JSON.parse(cleaned.slice(firstObj, lastObj + 1));
      } catch {
        // continue
      }
    }
    const firstArr = cleaned.indexOf("[");
    const lastArr = cleaned.lastIndexOf("]");
    if (firstArr !== -1 && lastArr > firstArr) {
      try {
        return JSON.parse(cleaned.slice(firstArr, lastArr + 1));
      } catch {
        // continue
      }
    }
    throw new AIProviderError({
      code: "malformed_response",
      message: "AI response did not contain valid JSON.",
    });
  }
}

export const MIN_ACCEPTANCE_CONFIDENCE = 0.72;

export function parseAnswerEvaluation(
  rawText: string,
  options?: { allowCrownJewel?: boolean },
): AnswerEvaluation {
  const parsed = extractJsonFromModelText(rawText) as Record<string, unknown>;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new AIProviderError({
      code: "malformed_response",
      message: "Evaluation JSON must be an object.",
    });
  }

  const rawVerdict = parsed.verdict;
  if (rawVerdict !== "accepted" && rawVerdict !== "rejected" && rawVerdict !== "uncertain") {
    throw new AIProviderError({
      code: "malformed_response",
      message: "Invalid evaluation verdict.",
    });
  }

  const canonicalAnswer =
    typeof parsed.canonicalAnswer === "string" && parsed.canonicalAnswer.trim().length > 0
      ? parsed.canonicalAnswer.trim().slice(0, 120)
      : null;

  const categoryMatch = Boolean(parsed.categoryMatch);
  const rawConf = typeof parsed.factualConfidence === "number" ? parsed.factualConfidence : 0;
  const factualConfidence = Math.max(0, Math.min(1, Number.isFinite(rawConf) ? rawConf : 0));

  const explanation =
    typeof parsed.explanation === "string" && parsed.explanation.trim().length > 0
      ? parsed.explanation.trim().slice(0, 320)
      : rawVerdict === "accepted"
        ? "Verified match for this dive prompt."
        : "Does not satisfy this prompt's conditions.";

  const evidence = Array.isArray(parsed.evidence)
    ? parsed.evidence
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .map((item) => item.trim().slice(0, 200))
        .slice(0, 4)
    : [];

  if (rawVerdict === "accepted") {
    if (!categoryMatch) {
      return {
        verdict: "rejected",
        canonicalAnswer,
        categoryMatch: false,
        factualConfidence,
        rarityScore: null,
        depthGained: null,
        rarityTier: null,
        rarityTierId: null,
        explanation,
        evidence,
        source: "ai-fallback",
        evaluationVersion: EVALUATION_VERSION,
      };
    }

    if (factualConfidence < MIN_ACCEPTANCE_CONFIDENCE || !canonicalAnswer) {
      return {
        verdict: "uncertain",
        canonicalAnswer,
        categoryMatch,
        factualConfidence,
        rarityScore: null,
        depthGained: null,
        rarityTier: null,
        rarityTierId: null,
        explanation: "Could not verify that answer with enough confidence. Try another pick.",
        evidence,
        source: "ai-fallback",
        errorCode: "low_confidence",
        evaluationVersion: EVALUATION_VERSION,
      };
    }

    const numericRarity =
      typeof parsed.rarityScore === "number" && Number.isFinite(parsed.rarityScore)
        ? parsed.rarityScore
        : 30;
    let snapped = snapRarityScore(numericRarity);

    // Reserve One in a Frillion (100 / 1,000m) for the designated crown jewel unless explicitly allowed
    if (snapped === 100 && !options?.allowCrownJewel) {
      snapped = 85;
    }

    const tier = getRarityTierForScore(snapped);

    return {
      verdict: "accepted",
      canonicalAnswer,
      categoryMatch: true,
      factualConfidence,
      rarityScore: snapped,
      depthGained: depthFromScore(snapped),
      rarityTier: tier.label,
      rarityTierId: tier.id,
      explanation,
      evidence,
      source: "ai-fallback",
      evaluationVersion: EVALUATION_VERSION,
    };
  }

  return {
    verdict: rawVerdict,
    canonicalAnswer,
    categoryMatch,
    factualConfidence,
    rarityScore: null,
    depthGained: null,
    rarityTier: null,
    rarityTierId: null,
    explanation,
    evidence,
    source: "ai-fallback",
    evaluationVersion: EVALUATION_VERSION,
  };
}

function asStringList(value: unknown, max = 8): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .map((item) => item.trim().slice(0, 220))
    .slice(0, max);
}

export function parseGeneratedQuestions(
  rawText: string,
  expectedCategory: CategoryId,
  sourceTag: "hackclub-ai" | "seed" = "hackclub-ai",
): GeneratedQuestion[] {
  const parsed = extractJsonFromModelText(rawText) as { questions?: unknown } | unknown[];
  const list = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === "object" && Array.isArray(parsed.questions)
      ? parsed.questions
      : null;

  if (!list) {
    throw new AIProviderError({
      code: "malformed_response",
      message: "Generated questions payload must contain a questions array.",
    });
  }

  const validDifficulties = new Set<Difficulty>(["easy", "medium", "hard"]);
  const out: GeneratedQuestion[] = [];
  const now = new Date().toISOString();

  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Record<string, unknown>;
    const prompt = typeof rec.prompt === "string" ? rec.prompt.trim() : "";
    const scope = typeof rec.scope === "string" ? rec.scope.trim() : "";
    const rawDiff = typeof rec.difficulty === "string" ? rec.difficulty.toLowerCase() : "medium";
    const difficulty: Difficulty = validDifficulties.has(rawDiff as Difficulty)
      ? (rawDiff as Difficulty)
      : "medium";

    const acceptanceCriteria = asStringList(rec.acceptanceCriteria, 6);
    const rejectionCriteria = asStringList(rec.rejectionCriteria, 6);
    const answerEntityTypes = asStringList(rec.answerEntityTypes, 4);
    const exampleAnswers = asStringList(rec.exampleAnswers, 6);
    const evidenceSources = asStringList(rec.evidenceSources, 5);
    const crownJewel =
      typeof rec.crownJewel === "string" && rec.crownJewel.trim().length > 0
        ? rec.crownJewel.trim().slice(0, 120)
        : undefined;

    if (prompt.length < 18 || acceptanceCriteria.length === 0 || exampleAnswers.length < 2) {
      continue;
    }

    const slug = prompt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32);

    out.push({
      id:
        typeof rec.id === "string" && rec.id.trim().length > 3
          ? rec.id.trim().slice(0, 64)
          : `${expectedCategory}-${slug}-${Date.now().toString(36).slice(-4)}${out.length}`,
      category: expectedCategory,
      prompt: prompt.slice(0, 220),
      difficulty,
      scope: scope.slice(0, 180) || "Verified senior competitive men's football history.",
      acceptanceCriteria,
      rejectionCriteria,
      answerEntityTypes: answerEntityTypes.length > 0 ? answerEntityTypes : ["football entity"],
      exampleAnswers,
      evidenceSources,
      ...(crownJewel ? { crownJewel } : {}),
      generatedBy: sourceTag,
      createdAt: now,
    });
  }

  if (out.length === 0) {
    throw new AIProviderError({
      code: "malformed_response",
      message: "No valid open-ended questions parsed from model output.",
    });
  }

  return out;
}
