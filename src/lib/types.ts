export type CategoryId =
  | "premier-league"
  | "all-time"
  | "goat-debate"
  | "champions-league"
  | "laliga"
  | "ligue-1"
  | "obscure";

export type Difficulty = "easy" | "medium" | "hard";

/**
 * The ONLY six scoring tiers in Frillion: The Deep Dive.
 * Every point equals exactly 10 metres descended.
 */
export type RarityScore = 10 | 15 | 30 | 60 | 85 | 100;

export type RarityTierId =
  | "plankton"
  | "too-clever"
  | "schooler"
  | "rare"
  | "deep-cut"
  | "one-in-a-frillion";

export type CuratedAnswer = {
  canonicalName: string;
  aliases: string[];
  tierId: RarityTierId;
  evidence: string;
  note?: string;
};

export type GeneratedQuestion = {
  id: string;
  category: CategoryId;
  prompt: string;
  difficulty: Difficulty;
  scope: string;
  acceptanceCriteria: string[];
  rejectionCriteria: string[];
  answerEntityTypes: string[];
  exampleAnswers: string[];
  evidenceSources: string[];
  /** Explicit crown-jewel "One in a Frillion" (100 pts / 1,000m) canonical answer */
  crownJewel?: string;
  /** Stable curated canonical answers with fixed rarity tier assignments */
  curatedAnswers?: CuratedAnswer[];
  /** True only when curatedAnswers holds the complete finite set (rejects unlisted AI hallucinations while still allowing typo/alias resolution). */
  exhaustive?: boolean;
  generatedBy?: "seed" | "hackclub-ai";
  createdAt?: string;
};

export type AnswerVerdict = "accepted" | "rejected" | "uncertain";

export type AnswerSource = "curated" | "cache" | "ai-fallback" | "none";

export type JudgeErrorCode =
  | "provider_unconfigured"
  | "invalid_request"
  | "auth_error"
  | "quota_exhausted"
  | "forbidden"
  | "rate_limited"
  | "timeout"
  | "malformed_response"
  | "network_error"
  | "empty_answer"
  | "low_confidence";

export type AnswerEvaluation = {
  verdict: AnswerVerdict;
  canonicalAnswer: string | null;
  categoryMatch: boolean;
  factualConfidence: number;
  rarityScore: RarityScore | null;
  depthGained: number | null;
  rarityTier: string | null;
  rarityTierId: RarityTierId | null;
  explanation: string;
  evidence: string[];
  source: AnswerSource;
  fromCache?: boolean;
  evaluationVersion?: string;
  errorCode?: JudgeErrorCode;
};

export type CategoryDefinition = {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  tagline: string;
  accentColor: string;
  accentSoft: string;
};

export type CategorySummary = CategoryDefinition & {
  questionCount: number;
};

export type ClientQuestion = {
  id: string;
  category: CategoryId;
  prompt: string;
  scope: string;
  difficulty: Difficulty;
  timeLimit: number;
  previewSeconds: number;
  answerEntityTypes: string[];
  index: number;
  totalQuestions: number;
};

export type ShotStatus = "accepted" | "expired" | "skipped" | "unjudged";

export type ShotOutcome = {
  index: number;
  questionId: string;
  prompt: string;
  scope: string;
  difficulty: Difficulty;
  status: ShotStatus;
  submittedAnswer: string;
  matchedCanonical: string | null;
  rarityScore: RarityScore | 0;
  depthGained: number;
  rarityTierId: RarityTierId | null;
  rarityLabel: string;
  points: number;
  attemptsCount: number;
  rejectedGuesses: string[];
  explanation: string;
  evidence: string[];
  exampleAnswers: string[];
  evidenceSources: string[];
  factualConfidence: number;
  source: AnswerSource;
  fromCache: boolean;
  estimatedRarity: true;
};

export type RuntimeProviderStatus = {
  judgeConfigured: boolean;
  judgeProviderName: string;
  judgeModel: string | null;
  judgePolicyNote: string;
  generatorConfigured: boolean;
  generatorModel: string | null;
  healthy: boolean;
  degradedReason: JudgeErrorCode | null;
  cacheSize: number;
  verifiedFallbackCount: number;
};

export type MatchPayload = {
  matchId: string;
  categoryId: CategoryId;
  questionIds: string[];
  currentIndex: number;
  awaitingNext: boolean;
  questionLocked: boolean;
  previewEndsAt: number;
  deadlineAt: number;
  attemptsCount: number;
  rejectedGuesses: string[];
  score: number;
  outcomes: ShotOutcome[];
  createdAt: number;
};

export type StartMatchResponse = {
  matchId: string;
  matchToken: string;
  categoryId: CategoryId;
  question: ClientQuestion;
  previewEndsAt: number;
  deadlineAt: number;
  serverNow: number;
  score: number;
  depthMeters: number;
  providerStatus: RuntimeProviderStatus;
};

export type SubmitShotResponse = {
  matchId: string;
  matchToken: string;
  evaluation: AnswerEvaluation;
  locked: boolean;
  outcome: ShotOutcome | null;
  attemptsCount: number;
  rejectedGuesses: string[];
  previewEndsAt: number;
  deadlineAt: number;
  serverNow: number;
  score: number;
  depthMeters: number;
  bestPickScore: number;
  isLastQuestion: boolean;
  completed: boolean;
  summary: MatchSummary | null;
};

export type NextPromptResponse = {
  matchId: string;
  matchToken: string;
  question: ClientQuestion;
  previewEndsAt: number;
  deadlineAt: number;
  serverNow: number;
  score: number;
  depthMeters: number;
};

export type MatchSummary = {
  matchId: string;
  categoryId: CategoryId;
  completedAt: number;
  totalScore: number;
  maxPossibleScore: number;
  totalDepthMeters: number;
  maxPossibleDepthMeters: number;
  acceptedCount: number;
  expiredCount: number;
  unjudgedCount: number;
  totalAttempts: number;
  foundOneInAFrillion: boolean;
  highestScoringAnswer: ShotOutcome | null;
  rarestAnswer: ShotOutcome | null;
  outcomes: ShotOutcome[];
};

export type SavedMatchRecord = {
  matchId: string;
  categoryId: CategoryId;
  completedAt: number;
  totalScore: number;
  totalDepthMeters: number;
  acceptedCount: number;
  expiredCount: number;
  unjudgedCount: number;
  foundOneInAFrillion: boolean;
  rarestAnswerName: string | null;
  rarestAnswerPoints: number;
  tierProfile: (RarityTierId | "miss" | "unjudged")[];
};

export type PlayerStats = {
  totalMatches: number;
  totalAccepted: number;
  totalQuestions: number;
  oneInAFrillionCount: number;
  bestOverallScore: number;
  bestDepthMeters: number;
  lastCategoryId: CategoryId | null;
  bestByCategory: Partial<Record<CategoryId, number>>;
  matchesByCategory: Partial<Record<CategoryId, number>>;
  recentQuestionIdsByCategory: Partial<Record<CategoryId, string[]>>;
  history: SavedMatchRecord[];
  soundEnabled: boolean;
};

export const MATCH_QUESTION_COUNT = 7;
export const READING_PREVIEW_SECONDS = 3;
export const DEFAULT_TIME_LIMIT_SECONDS = 25;
export const MAX_SCORE_PER_QUESTION = 100;
export const MAX_MATCH_SCORE = MATCH_QUESTION_COUNT * MAX_SCORE_PER_QUESTION;
export const DEPTH_PER_POINT = 10;
export const MAX_DEPTH_METERS = MAX_MATCH_SCORE * DEPTH_PER_POINT; // 7,000m
export const EVALUATION_VERSION = "frillion-dive-v3.0";
