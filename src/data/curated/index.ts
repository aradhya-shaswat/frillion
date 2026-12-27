import { ALL_TIME_CURATED } from "./all-time";
import { CHAMPIONS_LEAGUE_CURATED } from "./champions-league";
import { GOAT_CURATED } from "./goat-debate";
import { LALIGA_CURATED } from "./laliga";
import { LIGUE_1_CURATED } from "./ligue-1";
import { OBSCURE_CURATED } from "./obscure";
import { PREMIER_LEAGUE_CURATED } from "./premier-league";
import type { CuratedQuestionPack } from "./types";

export const CURATED_ANSWER_SETS: Record<string, CuratedQuestionPack> = {
  ...PREMIER_LEAGUE_CURATED,
  ...ALL_TIME_CURATED,
  ...GOAT_CURATED,
  ...CHAMPIONS_LEAGUE_CURATED,
  ...LALIGA_CURATED,
  ...LIGUE_1_CURATED,
  ...OBSCURE_CURATED,
};
