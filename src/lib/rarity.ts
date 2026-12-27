import {
  DEPTH_PER_POINT,
  MAX_DEPTH_METERS,
  type RarityScore,
  type RarityTierId,
} from "./types";

export type RarityTierMeta = {
  id: RarityTierId;
  label: string;
  shortLabel: string;
  score: RarityScore;
  depthMeters: number;
  color: string;
  borderColor: string;
  bgColor: string;
  tagline: string;
};

/**
 * The ONLY six scoring tiers in Frillion: The Deep Dive.
 * SURFACE is the starting position at 0m, NOT a seventh rarity tier.
 */
export const RARITY_TIERS: readonly RarityTierMeta[] = [
  {
    id: "plankton",
    label: "Plankton",
    shortLabel: "PLANKTON",
    score: 10,
    depthMeters: 100,
    color: "#7fc8d9",
    borderColor: "#4ea0b3",
    bgColor: "rgba(127, 200, 217, 0.16)",
    tagline: "The obvious first instinct",
  },
  {
    id: "too-clever",
    label: "Too Clever",
    shortLabel: "TOO CLEVER",
    score: 15,
    depthMeters: 150,
    color: "#a594ff",
    borderColor: "#7c67e0",
    bgColor: "rgba(165, 148, 255, 0.18)",
    tagline: "Sounds sneaky, everyone thinks of it",
  },
  {
    id: "schooler",
    label: "Schooler",
    shortLabel: "SCHOOLER",
    score: 30,
    depthMeters: 300,
    color: "#4dd4f0",
    borderColor: "#2ba4bf",
    bgColor: "rgba(77, 212, 240, 0.16)",
    tagline: "Respectable middle-depth recall",
  },
  {
    id: "rare",
    label: "Rare",
    shortLabel: "RARE",
    score: 60,
    depthMeters: 600,
    color: "#52e3a8",
    borderColor: "#28b37c",
    bgColor: "rgba(82, 227, 168, 0.16)",
    tagline: "Genuine broader knowledge",
  },
  {
    id: "deep-cut",
    label: "Deep Cut",
    shortLabel: "DEEP CUT",
    score: 85,
    depthMeters: 850,
    color: "#ff5272",
    borderColor: "#d63355",
    bgColor: "rgba(255, 82, 114, 0.18)",
    tagline: "Specialist archive pull",
  },
  {
    id: "one-in-a-frillion",
    label: "One in a Frillion",
    shortLabel: "ONE IN A FRILLION",
    score: 100,
    depthMeters: 1000,
    color: "#ffd166",
    borderColor: "#e0ad38",
    bgColor: "rgba(255, 209, 102, 0.22)",
    tagline: "Crown-jewel folklore discovery",
  },
] as const;

const TIER_BY_SCORE = new Map<number, RarityTierMeta>(
  RARITY_TIERS.map((tier) => [tier.score, tier]),
);

const TIER_BY_ID = new Map<RarityTierId, RarityTierMeta>(
  RARITY_TIERS.map((tier) => [tier.id, tier]),
);

/**
 * Single source of truth for depth: every point equals exactly 10 metres.
 */
export function depthFromScore(score: number): number {
  const safe = Math.max(0, Math.round(score));
  return Math.min(MAX_DEPTH_METERS, safe * DEPTH_PER_POINT);
}

export function formatDepth(depthMeters: number, signed = true): string {
  const safe = Math.max(0, Math.round(depthMeters));
  if (safe === 0) return "0m";
  const formatted = safe.toLocaleString("en-US");
  return signed ? `-${formatted}m` : `${formatted}m`;
}

export function snapRarityScore(rawScore: number): RarityScore {
  if (rawScore >= 93) return 100;
  if (rawScore >= 73) return 85;
  if (rawScore >= 45) return 60;
  if (rawScore >= 23) return 30;
  if (rawScore >= 13) return 15;
  return 10;
}

export function getRarityTierForScore(score: number): RarityTierMeta {
  return TIER_BY_SCORE.get(score) ?? TIER_BY_SCORE.get(snapRarityScore(score)) ?? RARITY_TIERS[0];
}

export function getRarityTierById(id: RarityTierId | null): RarityTierMeta | null {
  if (!id) return null;
  return TIER_BY_ID.get(id) ?? null;
}

export type DepthZoneMeta = {
  id: string;
  label: string;
  minDepth: number;
  maxDepth: number;
  color: string;
};

/**
 * Environmental depth zones for the vertical dive visualizer.
 * SURFACE is the starting position/zone at 0m, NOT a rarity tier.
 */
export const DEPTH_ZONES: readonly DepthZoneMeta[] = [
  { id: "surface", label: "SURFACE", minDepth: 0, maxDepth: 0, color: "#7fc8d9" },
  { id: "sunlit", label: "SUNLIT PITCH", minDepth: 1, maxDepth: 999, color: "#4dd4f0" },
  { id: "twilight", label: "TWILIGHT ARCHIVE", minDepth: 1000, maxDepth: 2499, color: "#52e3a8" },
  { id: "midnight", label: "MIDNIGHT TERRACE", minDepth: 2500, maxDepth: 4499, color: "#a594ff" },
  { id: "abyss", label: "ABYSSAL VAULT", minDepth: 4500, maxDepth: 6199, color: "#ff5272" },
  { id: "trench", label: "FRILLION TRENCH", minDepth: 6200, maxDepth: 7000, color: "#ffd166" },
] as const;

export function getDepthZone(depthMeters: number): DepthZoneMeta {
  const safe = Math.max(0, depthMeters);
  if (safe === 0) return DEPTH_ZONES[0];
  for (let i = DEPTH_ZONES.length - 1; i >= 1; i--) {
    if (safe >= DEPTH_ZONES[i].minDepth) return DEPTH_ZONES[i];
  }
  return DEPTH_ZONES[1];
}

export function getDiveRank(totalScore: number): {
  title: string;
  subtitle: string;
  color: string;
} {
  const depth = depthFromScore(totalScore);
  if (depth >= 5500) {
    return {
      title: "ABYSSAL FOLKLORE",
      subtitle: "You reached the bottom shelf of football memory.",
      color: "#ffd166",
    };
  }
  if (depth >= 4000) {
    return {
      title: "TRENCH EXPLORER",
      subtitle: "Deep specialist pulls across forgotten eras.",
      color: "#ff5272",
    };
  }
  if (depth >= 2400) {
    return {
      title: "TWILIGHT DIVER",
      subtitle: "Well past the obvious names — proper recall.",
      color: "#52e3a8",
    };
  }
  if (depth >= 1000) {
    return {
      title: "REEF SWIMMER",
      subtitle: "Clear of the surface. Dig past your first instinct next dive.",
      color: "#4dd4f0",
    };
  }
  return {
    title: "AT THE SURFACE",
    subtitle: "Shallow water today — push past Plankton on your next dive.",
    color: "#7fc8d9",
  };
}
