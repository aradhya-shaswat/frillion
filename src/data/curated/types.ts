import type { CuratedAnswer, RarityTierId } from "@/lib/types";

export type CuratedQuestionPack = {
  crownJewel: string;
  answers: CuratedAnswer[];
  /** True only when answers contains every legally valid entity for this prompt. */
  exhaustive?: boolean;
};

export function ans(
  canonicalName: string,
  tierId: RarityTierId,
  aliases: string[],
  evidence: string,
  note?: string,
): CuratedAnswer {
  return { canonicalName, tierId, aliases, evidence, ...(note ? { note } : {}) };
}
