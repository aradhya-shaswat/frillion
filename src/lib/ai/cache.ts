import fs from "node:fs";
import path from "node:path";
import { normalizeAnswer } from "../normalize";
import { EVALUATION_VERSION, type AnswerEvaluation } from "../types";

const globalForCache = globalThis as typeof globalThis & {
  __frillionEvalCache?: Map<string, AnswerEvaluation>;
  __frillionEvalCacheLoaded?: boolean;
};

const CACHE_DIR = path.join(process.cwd(), ".frillion-cache");
const CACHE_FILE = path.join(CACHE_DIR, "judgements.json");
const MAX_CACHE_ENTRIES = 10_000;

export function buildEvalCacheKey(
  questionId: string,
  answer: string,
  evaluationVersion: string = EVALUATION_VERSION,
): string {
  const normalized = normalizeAnswer(answer);
  return `${questionId}::${normalized}::${evaluationVersion}`;
}

function getMemoryCache(): Map<string, AnswerEvaluation> {
  if (!globalForCache.__frillionEvalCache) {
    globalForCache.__frillionEvalCache = new Map<string, AnswerEvaluation>();
  }

  if (!globalForCache.__frillionEvalCacheLoaded) {
    globalForCache.__frillionEvalCacheLoaded = true;
    try {
      if (fs.existsSync(CACHE_FILE)) {
        const raw = fs.readFileSync(CACHE_FILE, "utf8");
        const parsed = JSON.parse(raw) as Record<string, AnswerEvaluation>;
        for (const [k, v] of Object.entries(parsed)) {
          if (v && (v.verdict === "accepted" || v.verdict === "rejected")) {
            globalForCache.__frillionEvalCache.set(k, v);
          }
        }
      }
    } catch {
      // Read-only / serverless filesystem — run cleanly in memory
    }
  }

  return globalForCache.__frillionEvalCache;
}

function persistCacheQuietly(cache: Map<string, AnswerEvaluation>): void {
  try {
    if (!fs.existsSync(CACHE_DIR)) {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
    const obj: Record<string, AnswerEvaluation> = {};
    for (const [k, v] of cache.entries()) {
      obj[k] = v;
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(obj), "utf8");
  } catch {
    // Gracefully ignore write failures on read-only serverless runtimes (e.g. Vercel)
  }
}

export function getCachedEvaluation(
  questionId: string,
  answer: string,
  evaluationVersion: string = EVALUATION_VERSION,
): AnswerEvaluation | null {
  const key = buildEvalCacheKey(questionId, answer, evaluationVersion);
  const hit = getMemoryCache().get(key);
  if (!hit) return null;
  return { ...hit, fromCache: true };
}

/**
 * Caches accepted and rejected evaluations under BOTH the raw normalized input
 * and the resolved canonical entity name so equivalent answers always receive
 * identical scores across players. Never caches uncertain/error rulings.
 */
export function setCachedEvaluation(
  questionId: string,
  rawAnswer: string,
  evaluation: AnswerEvaluation,
  evaluationVersion: string = EVALUATION_VERSION,
): AnswerEvaluation {
  if (evaluation.verdict === "uncertain") {
    return evaluation;
  }

  const cache = getMemoryCache();

  const evictIfNeeded = () => {
    if (cache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey) cache.delete(oldestKey);
    }
  };

  const canonicalKey = evaluation.canonicalAnswer
    ? buildEvalCacheKey(questionId, evaluation.canonicalAnswer, evaluationVersion)
    : null;

  // Fairness rule: if canonical answer already has a stored accepted score, reuse it!
  if (canonicalKey && evaluation.verdict === "accepted") {
    const existingCanonical = cache.get(canonicalKey);
    if (existingCanonical && existingCanonical.verdict === "accepted") {
      const rawKey = buildEvalCacheKey(questionId, rawAnswer, evaluationVersion);
      if (!cache.has(rawKey)) {
        evictIfNeeded();
        cache.set(rawKey, existingCanonical);
        persistCacheQuietly(cache);
      }
      return { ...existingCanonical, fromCache: true };
    }
  }

  const stored: AnswerEvaluation = {
    ...evaluation,
    fromCache: false,
    evaluationVersion,
  };

  const rawKey = buildEvalCacheKey(questionId, rawAnswer, evaluationVersion);
  evictIfNeeded();
  cache.set(rawKey, stored);

  if (canonicalKey && canonicalKey !== rawKey && evaluation.verdict === "accepted") {
    evictIfNeeded();
    cache.set(canonicalKey, stored);
  }

  persistCacheQuietly(cache);
  return stored;
}

export function getEvaluationCacheSize(): number {
  return getMemoryCache().size;
}

export function clearEvaluationCache(): void {
  const cache = getMemoryCache();
  cache.clear();
  try {
    if (fs.existsSync(CACHE_FILE)) {
      fs.unlinkSync(CACHE_FILE);
    }
  } catch {
    // Ignore
  }
}
