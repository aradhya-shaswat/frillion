import { depthFromScore } from "./rarity";
import type { CategoryId, MatchSummary, PlayerStats, SavedMatchRecord } from "./types";

export const STATS_STORAGE_KEY = "frillion.playerStats.v3";
export const MAX_SAVED_HISTORY = 24;

export function createEmptyPlayerStats(): PlayerStats {
  return {
    totalMatches: 0,
    totalAccepted: 0,
    totalQuestions: 0,
    oneInAFrillionCount: 0,
    bestOverallScore: 0,
    bestDepthMeters: 0,
    lastCategoryId: null,
    bestByCategory: {},
    matchesByCategory: {},
    recentQuestionIdsByCategory: {},
    history: [],
    soundEnabled: true,
  };
}

export function applyCompletedMatchToStats(
  current: PlayerStats,
  summary: MatchSummary,
): PlayerStats {
  if (current.history.some((entry) => entry.matchId === summary.matchId)) {
    return current;
  }

  const totalDepth = depthFromScore(summary.totalScore);
  const record: SavedMatchRecord = {
    matchId: summary.matchId,
    categoryId: summary.categoryId,
    completedAt: summary.completedAt,
    totalScore: summary.totalScore,
    totalDepthMeters: totalDepth,
    acceptedCount: summary.acceptedCount,
    expiredCount: summary.expiredCount,
    unjudgedCount: summary.unjudgedCount,
    foundOneInAFrillion: summary.foundOneInAFrillion,
    rarestAnswerName: summary.rarestAnswer?.matchedCanonical ?? null,
    rarestAnswerPoints: summary.rarestAnswer?.points ?? 0,
    tierProfile: summary.outcomes.map((item) =>
      item.status === "accepted" && item.rarityTierId
        ? item.rarityTierId
        : item.status === "unjudged"
          ? "unjudged"
          : "miss",
    ),
  };

  const prevBest = current.bestByCategory[summary.categoryId] ?? 0;
  const prevMatches = current.matchesByCategory[summary.categoryId] ?? 0;
  const seenIds = summary.outcomes.map((item) => item.questionId);
  const mergedRecent = Array.from(
    new Set([...seenIds, ...(current.recentQuestionIdsByCategory[summary.categoryId] ?? [])]),
  ).slice(0, 21);

  const nextBestScore = Math.max(current.bestOverallScore, summary.totalScore);

  return {
    ...current,
    totalMatches: current.totalMatches + 1,
    totalAccepted: current.totalAccepted + summary.acceptedCount,
    totalQuestions: current.totalQuestions + summary.outcomes.length,
    oneInAFrillionCount:
      current.oneInAFrillionCount +
      summary.outcomes.filter((item) => item.rarityTierId === "one-in-a-frillion").length,
    bestOverallScore: nextBestScore,
    bestDepthMeters: depthFromScore(nextBestScore),
    lastCategoryId: summary.categoryId,
    bestByCategory: {
      ...current.bestByCategory,
      [summary.categoryId]: Math.max(prevBest, summary.totalScore),
    },
    matchesByCategory: {
      ...current.matchesByCategory,
      [summary.categoryId]: prevMatches + 1,
    },
    recentQuestionIdsByCategory: {
      ...current.recentQuestionIdsByCategory,
      [summary.categoryId]: mergedRecent,
    },
    history: [record, ...current.history].slice(0, MAX_SAVED_HISTORY),
  };
}

function getSafeStorage(
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): Pick<Storage, "getItem" | "setItem" | "removeItem"> | null {
  if (storage) return storage;
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadPlayerStats(
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): PlayerStats {
  const store = getSafeStorage(storage);
  if (!store) return createEmptyPlayerStats();

  try {
    const raw = store.getItem(STATS_STORAGE_KEY);
    if (!raw) return createEmptyPlayerStats();
    const parsed = JSON.parse(raw) as Partial<PlayerStats>;
    const bestOverallScore = typeof parsed.bestOverallScore === "number" ? parsed.bestOverallScore : 0;
    return {
      ...createEmptyPlayerStats(),
      ...parsed,
      bestOverallScore,
      bestDepthMeters: depthFromScore(bestOverallScore),
      bestByCategory: parsed.bestByCategory ?? {},
      matchesByCategory: parsed.matchesByCategory ?? {},
      recentQuestionIdsByCategory: parsed.recentQuestionIdsByCategory ?? {},
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, MAX_SAVED_HISTORY) : [],
      soundEnabled: typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true,
    };
  } catch {
    return createEmptyPlayerStats();
  }
}

export function savePlayerStats(
  stats: PlayerStats,
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): void {
  const store = getSafeStorage(storage);
  if (!store) return;
  try {
    store.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage errors
  }
}

export function recordCompletedMatch(
  summary: MatchSummary,
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): PlayerStats {
  const updated = applyCompletedMatchToStats(loadPlayerStats(storage), summary);
  savePlayerStats(updated, storage);
  return updated;
}

export function updateLastCategory(
  categoryId: CategoryId,
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): PlayerStats {
  const updated: PlayerStats = { ...loadPlayerStats(storage), lastCategoryId: categoryId };
  savePlayerStats(updated, storage);
  return updated;
}

export function updateSoundPreference(
  soundEnabled: boolean,
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): PlayerStats {
  const updated: PlayerStats = { ...loadPlayerStats(storage), soundEnabled };
  savePlayerStats(updated, storage);
  return updated;
}

export function clearPlayerStats(
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">,
): PlayerStats {
  const store = getSafeStorage(storage);
  const fresh = createEmptyPlayerStats();
  if (store) {
    try {
      store.removeItem(STATS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return fresh;
}
