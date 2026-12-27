import { depthFromScore } from "./rarity";
import {
  DEFAULT_TIME_LIMIT_SECONDS,
  MATCH_QUESTION_COUNT,
  MAX_DEPTH_METERS,
  MAX_MATCH_SCORE,
  READING_PREVIEW_SECONDS,
  type CategoryId,
  type ClientQuestion,
  type Difficulty,
  type GeneratedQuestion,
  type MatchSummary,
  type ShotOutcome,
} from "./types";

function shuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateMatchQuestions(params: {
  allQuestions: GeneratedQuestion[];
  categoryId: CategoryId;
  count?: number;
  recentQuestionIds?: string[];
  rng?: () => number;
}): GeneratedQuestion[] {
  const {
    allQuestions,
    categoryId,
    count = MATCH_QUESTION_COUNT,
    recentQuestionIds = [],
    rng = Math.random,
  } = params;

  const categoryPool = allQuestions.filter((q) => q.category === categoryId);
  if (categoryPool.length < count) {
    throw new Error(
      `Category "${categoryId}" has only ${categoryPool.length} questions; need at least ${count}.`,
    );
  }

  const recentSet = new Set(recentQuestionIds);
  const fresh = categoryPool.filter((q) => !recentSet.has(q.id));
  const recycled = categoryPool.filter((q) => recentSet.has(q.id));

  const byDifficulty = (list: GeneratedQuestion[], diff: Difficulty) =>
    shuffle(
      list.filter((q) => q.difficulty === diff),
      rng,
    );

  const selected: GeneratedQuestion[] = [];
  const usedIds = new Set<string>();

  const tryPick = (candidate: GeneratedQuestion | undefined) => {
    if (!candidate || usedIds.has(candidate.id) || selected.length >= count) return false;
    usedIds.add(candidate.id);
    selected.push(candidate);
    return true;
  };

  const targets: { diff: Difficulty; want: number }[] = [
    { diff: "easy", want: 2 },
    { diff: "medium", want: 3 },
    { diff: "hard", want: 2 },
  ];

  // Pass 1: balanced selection strictly from fresh prompts
  for (const { diff, want } of targets) {
    const candidates = byDifficulty(fresh, diff);
    let picked = 0;
    for (const candidate of candidates) {
      if (picked >= want) break;
      if (tryPick(candidate)) picked += 1;
    }
  }

  // Pass 2: leftover fresh prompts before recycling
  if (selected.length < count) {
    for (const candidate of shuffle(fresh, rng)) {
      if (selected.length >= count) break;
      tryPick(candidate);
    }
  }

  // Pass 3: recycle only if fresh pool cannot fill count
  if (selected.length < count) {
    for (const candidate of shuffle(recycled, rng)) {
      if (selected.length >= count) break;
      tryPick(candidate);
    }
  }

  // Final shuffle with an approachable prompt first when available
  const ordered = shuffle(selected, rng);
  const easyIdx = ordered.findIndex((q) => q.difficulty === "easy");
  if (easyIdx > 0) {
    [ordered[0], ordered[easyIdx]] = [ordered[easyIdx], ordered[0]];
  }

  return ordered.slice(0, count);
}

export function toClientQuestion(
  question: GeneratedQuestion,
  index: number,
  totalQuestions: number = MATCH_QUESTION_COUNT,
): ClientQuestion {
  return {
    id: question.id,
    category: question.category,
    prompt: question.prompt,
    scope: question.scope,
    difficulty: question.difficulty,
    timeLimit: DEFAULT_TIME_LIMIT_SECONDS,
    previewSeconds: READING_PREVIEW_SECONDS,
    answerEntityTypes: question.answerEntityTypes,
    index,
    totalQuestions,
  };
}

export function buildMatchSummary(params: {
  matchId: string;
  categoryId: CategoryId;
  outcomes: ShotOutcome[];
  completedAt?: number;
}): MatchSummary {
  const { matchId, categoryId, outcomes, completedAt = Date.now() } = params;
  const sortedOutcomes = [...outcomes].sort((a, b) => a.index - b.index);
  const totalScore = sortedOutcomes.reduce((sum, item) => sum + item.points, 0);
  const totalDepthMeters = depthFromScore(totalScore);
  const acceptedOutcomes = sortedOutcomes.filter((item) => item.status === "accepted");
  const expiredCount = sortedOutcomes.filter(
    (item) => item.status === "expired" || item.status === "skipped",
  ).length;
  const unjudgedCount = sortedOutcomes.filter((item) => item.status === "unjudged").length;
  const totalAttempts = sortedOutcomes.reduce((sum, item) => sum + item.attemptsCount, 0);
  const foundOneInAFrillion = acceptedOutcomes.some(
    (item) => item.rarityTierId === "one-in-a-frillion",
  );

  let highestScoringAnswer: ShotOutcome | null = null;
  let rarestAnswer: ShotOutcome | null = null;

  for (const item of acceptedOutcomes) {
    if (!highestScoringAnswer || item.points > highestScoringAnswer.points) {
      highestScoringAnswer = item;
    }
    if (!rarestAnswer || item.rarityScore > rarestAnswer.rarityScore) {
      rarestAnswer = item;
    }
  }

  return {
    matchId,
    categoryId,
    completedAt,
    totalScore,
    maxPossibleScore: MAX_MATCH_SCORE,
    totalDepthMeters,
    maxPossibleDepthMeters: MAX_DEPTH_METERS,
    acceptedCount: acceptedOutcomes.length,
    expiredCount,
    unjudgedCount,
    totalAttempts,
    foundOneInAFrillion,
    highestScoringAnswer,
    rarestAnswer,
    outcomes: sortedOutcomes,
  };
}
