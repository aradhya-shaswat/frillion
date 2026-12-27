import fs from "node:fs";
import path from "node:path";
import { CURATED_ANSWER_SETS } from "@/data/curated";
import { SEED_QUESTIONS } from "@/data/seed-questions";
import { normalizeAnswer } from "../normalize";
import type { CategoryId, CuratedAnswer, GeneratedQuestion } from "../types";

const POOL_DIR = path.join(process.cwd(), "data");
const POOL_FILE = path.join(POOL_DIR, "generated-questions.json");

const VERIFIED_DIR = path.join(process.cwd(), ".frillion-cache");
const VERIFIED_FILE = path.join(VERIFIED_DIR, "verified-answers.json");

const globalForStore = globalThis as typeof globalThis & {
  __frillionDynamicPool?: GeneratedQuestion[];
  __frillionVerifiedAnswers?: Record<string, CuratedAnswer[]>;
  __frillionVerifiedLoaded?: boolean;
};

function readDiskPool(): GeneratedQuestion[] {
  try {
    if (!fs.existsSync(POOL_FILE)) return [];
    const raw = fs.readFileSync(POOL_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as GeneratedQuestion[]) : [];
  } catch {
    return [];
  }
}

function getDynamicPool(): GeneratedQuestion[] {
  if (!globalForStore.__frillionDynamicPool) {
    globalForStore.__frillionDynamicPool = readDiskPool();
  }
  return globalForStore.__frillionDynamicPool;
}

function getVerifiedAnswersMap(): Record<string, CuratedAnswer[]> {
  if (!globalForStore.__frillionVerifiedAnswers) {
    globalForStore.__frillionVerifiedAnswers = {};
  }
  if (!globalForStore.__frillionVerifiedLoaded) {
    globalForStore.__frillionVerifiedLoaded = true;
    try {
      if (fs.existsSync(VERIFIED_FILE)) {
        const raw = fs.readFileSync(VERIFIED_FILE, "utf8");
        const parsed = JSON.parse(raw) as Record<string, CuratedAnswer[]>;
        if (parsed && typeof parsed === "object") {
          globalForStore.__frillionVerifiedAnswers = parsed;
        }
      }
    } catch {
      // Read-only runtime — stays in memory
    }
  }
  return globalForStore.__frillionVerifiedAnswers;
}

function persistDiskPool(items: GeneratedQuestion[]): boolean {
  try {
    if (!fs.existsSync(POOL_DIR)) {
      fs.mkdirSync(POOL_DIR, { recursive: true });
    }
    fs.writeFileSync(POOL_FILE, JSON.stringify(items, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

function persistVerifiedAnswers(map: Record<string, CuratedAnswer[]>): void {
  try {
    if (!fs.existsSync(VERIFIED_DIR)) {
      fs.mkdirSync(VERIFIED_DIR, { recursive: true });
    }
    fs.writeFileSync(VERIFIED_FILE, JSON.stringify(map, null, 2), "utf8");
  } catch {
    // Gracefully skip on read-only serverless runtimes
  }
}

function enrichWithCurated(question: GeneratedQuestion): GeneratedQuestion {
  const pack = CURATED_ANSWER_SETS[question.id];
  const dynamicVerified = getVerifiedAnswersMap()[question.id] ?? [];

  const baseAnswers = pack?.answers ?? question.curatedAnswers ?? [];
  const mergedAnswers = [...baseAnswers];
  const seenCanon = new Set(baseAnswers.map((a) => normalizeAnswer(a.canonicalName)));

  for (const extra of dynamicVerified) {
    const key = normalizeAnswer(extra.canonicalName);
    if (!seenCanon.has(key)) {
      seenCanon.add(key);
      mergedAnswers.push(extra);
    }
  }

  return {
    ...question,
    crownJewel: pack?.crownJewel ?? question.crownJewel,
    curatedAnswers: mergedAnswers,
    exhaustive: pack?.exhaustive ?? question.exhaustive,
  };
}

export function getAllQuestions(): GeneratedQuestion[] {
  const seenIds = new Set<string>();
  const seenPrompts = new Set<string>();
  const merged: GeneratedQuestion[] = [];

  for (const question of [...getDynamicPool(), ...SEED_QUESTIONS]) {
    const promptKey = `${question.category}::${normalizeAnswer(question.prompt)}`;
    if (seenIds.has(question.id) || seenPrompts.has(promptKey)) continue;
    seenIds.add(question.id);
    seenPrompts.add(promptKey);
    merged.push(enrichWithCurated(question));
  }

  return merged;
}

export function getQuestionById(id: string): GeneratedQuestion | undefined {
  const raw = [...getDynamicPool(), ...SEED_QUESTIONS].find((q) => q.id === id);
  return raw ? enrichWithCurated(raw) : undefined;
}

export function getQuestionsByCategory(categoryId: CategoryId): GeneratedQuestion[] {
  return getAllQuestions().filter((q) => q.category === categoryId);
}

export function getQuestionCountByCategory(categoryId: CategoryId): number {
  return getQuestionsByCategory(categoryId).length;
}

/**
 * Stores a newly AI-verified canonical answer so future players get instant,
 * consistent tier scoring for the same answer.
 */
export function recordVerifiedFallbackAnswer(
  questionId: string,
  answer: CuratedAnswer,
): void {
  const map = getVerifiedAnswersMap();
  const list = map[questionId] ?? [];
  const norm = normalizeAnswer(answer.canonicalName);
  if (list.some((item) => normalizeAnswer(item.canonicalName) === norm)) return;

  map[questionId] = [...list, answer];
  persistVerifiedAnswers(map);
}

export function getVerifiedFallbackCount(): number {
  const map = getVerifiedAnswersMap();
  return Object.values(map).reduce((sum, list) => sum + list.length, 0);
}

export function saveGeneratedQuestions(incoming: GeneratedQuestion[]): {
  added: GeneratedQuestion[];
  skippedDuplicates: number;
  persistedToDisk: boolean;
} {
  const pool = getDynamicPool();
  const existingIds = new Set<string>(getAllQuestions().map((q) => q.id));
  const existingPrompts = new Set<string>(
    getAllQuestions().map((q) => `${q.category}::${normalizeAnswer(q.prompt)}`),
  );

  const added: GeneratedQuestion[] = [];
  let skippedDuplicates = 0;

  for (const question of incoming) {
    const promptKey = `${question.category}::${normalizeAnswer(question.prompt)}`;
    if (existingIds.has(question.id) || existingPrompts.has(promptKey)) {
      skippedDuplicates += 1;
      continue;
    }
    existingIds.add(question.id);
    existingPrompts.add(promptKey);
    pool.push(question);
    added.push(question);
  }

  const persistedToDisk = added.length > 0 ? persistDiskPool(pool) : true;
  return { added, skippedDuplicates, persistedToDisk };
}

export function clearDynamicPoolForTests(): void {
  globalForStore.__frillionDynamicPool = [];
  globalForStore.__frillionVerifiedAnswers = {};
  globalForStore.__frillionVerifiedLoaded = true;
}
