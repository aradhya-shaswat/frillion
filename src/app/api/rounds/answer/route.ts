import { NextResponse } from "next/server";
import { evaluateOpenEndedAnswer } from "@/lib/ai/evaluator";
import { getQuestionById } from "@/lib/ai/question-store";
import { depthFromScore } from "@/lib/rarity";
import { buildMatchSummary } from "@/lib/round-engine";
import {
  DEADLINE_NETWORK_GRACE_MS,
  isPromptLocked,
  markPromptLocked,
  signMatchToken,
  verifyMatchToken,
} from "@/lib/session";
import {
  EVALUATION_VERSION,
  MATCH_QUESTION_COUNT,
  type AnswerEvaluation,
  type MatchPayload,
  type ShotOutcome,
  type SubmitShotResponse,
} from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = body as {
    roundToken?: unknown;
    matchToken?: unknown;
    questionIndex?: unknown;
    answer?: unknown;
    timedOut?: unknown;
    skip?: unknown;
  };

  const rawToken =
    typeof parsed.matchToken === "string"
      ? parsed.matchToken
      : typeof parsed.roundToken === "string"
        ? parsed.roundToken
        : "";

  if (!rawToken) {
    return NextResponse.json({ error: "Missing match token." }, { status: 400 });
  }

  const state = verifyMatchToken(rawToken);
  if (!state) {
    return NextResponse.json(
      { error: "Dive session expired or invalid. Please start a new dive." },
      { status: 401 },
    );
  }

  if (
    typeof parsed.questionIndex !== "number" ||
    parsed.questionIndex !== state.currentIndex ||
    state.awaitingNext ||
    state.questionLocked ||
    state.outcomes.some((item) => item.index === state.currentIndex) ||
    isPromptLocked(state.matchId, state.currentIndex)
  ) {
    return NextResponse.json(
      { error: "This prompt is already locked." },
      { status: 409 },
    );
  }

  const questionId = state.questionIds[state.currentIndex];
  const question = questionId ? getQuestionById(questionId) : undefined;
  if (!question) {
    return NextResponse.json({ error: "Prompt not found." }, { status: 404 });
  }

  const serverNow = Date.now();
  const isLastQuestion = state.currentIndex >= state.questionIds.length - 1;
  const rawAnswer = typeof parsed.answer === "string" ? parsed.answer.trim().slice(0, 120) : "";
  const isSkip = parsed.skip === true;
  const isTimedOut =
    parsed.timedOut === true ||
    (!isSkip && serverNow > state.deadlineAt + DEADLINE_NETWORK_GRACE_MS);

  const finalizeLocked = (
    outcome: ShotOutcome,
    evaluation: AnswerEvaluation,
    attemptsCount: number,
    rejectedGuesses: string[],
  ) => {
    markPromptLocked(state.matchId, state.currentIndex);
    const nextOutcomes = [...state.outcomes, outcome];
    const nextScore = state.score + outcome.points;
    const nextDepth = depthFromScore(nextScore);
    const bestPickScore = nextOutcomes.reduce(
      (max, item) => (item.points > max ? item.points : max),
      0,
    );

    const updatedPayload: MatchPayload = {
      ...state,
      score: nextScore,
      outcomes: nextOutcomes,
      attemptsCount,
      rejectedGuesses,
      questionLocked: true,
      awaitingNext: !isLastQuestion,
    };

    const summary = isLastQuestion
      ? buildMatchSummary({
          matchId: state.matchId,
          categoryId: state.categoryId,
          outcomes: nextOutcomes,
          completedAt: serverNow,
        })
      : null;

    const response: SubmitShotResponse = {
      matchId: state.matchId,
      matchToken: signMatchToken(updatedPayload),
      evaluation,
      locked: true,
      outcome,
      attemptsCount,
      rejectedGuesses,
      previewEndsAt: state.previewEndsAt,
      deadlineAt: state.deadlineAt,
      serverNow,
      score: nextScore,
      depthMeters: nextDepth,
      bestPickScore,
      isLastQuestion,
      completed: isLastQuestion && nextOutcomes.length === MATCH_QUESTION_COUNT,
      summary,
    };

    return NextResponse.json(response);
  };

  if (isSkip) {
    const status = state.rejectedGuesses.length === 0 ? "unjudged" : "skipped";
    const outcome: ShotOutcome = {
      index: state.currentIndex,
      questionId: question.id,
      prompt: question.prompt,
      scope: question.scope,
      difficulty: question.difficulty,
      status,
      submittedAnswer: rawAnswer,
      matchedCanonical: null,
      rarityScore: 0,
      depthGained: 0,
      rarityTierId: null,
      rarityLabel: status === "unjudged" ? "Saved / Unjudged" : "Skipped",
      points: 0,
      attemptsCount: state.attemptsCount,
      rejectedGuesses: state.rejectedGuesses,
      explanation:
        status === "unjudged"
          ? "Saved without scoring because the answer could not be verified."
          : "Prompt skipped before locking an accepted answer.",
      evidence: [],
      exampleAnswers: question.exampleAnswers,
      evidenceSources: question.evidenceSources,
      factualConfidence: 0,
      source: "none",
      fromCache: false,
      estimatedRarity: true,
    };

    const evaluation: AnswerEvaluation = {
      verdict: "uncertain",
      canonicalAnswer: null,
      categoryMatch: false,
      factualConfidence: 0,
      rarityScore: null,
      depthGained: null,
      rarityTier: null,
      rarityTierId: null,
      explanation: outcome.explanation,
      evidence: [],
      source: "none",
      evaluationVersion: EVALUATION_VERSION,
    };

    return finalizeLocked(outcome, evaluation, state.attemptsCount, state.rejectedGuesses);
  }

  if (isTimedOut) {
    const outcome: ShotOutcome = {
      index: state.currentIndex,
      questionId: question.id,
      prompt: question.prompt,
      scope: question.scope,
      difficulty: question.difficulty,
      status: "expired",
      submittedAnswer: rawAnswer,
      matchedCanonical: null,
      rarityScore: 0,
      depthGained: 0,
      rarityTierId: null,
      rarityLabel: "Expired",
      points: 0,
      attemptsCount: state.attemptsCount,
      rejectedGuesses: state.rejectedGuesses,
      explanation: "Time expired before an accepted answer locked in.",
      evidence: [],
      exampleAnswers: question.exampleAnswers,
      evidenceSources: question.evidenceSources,
      factualConfidence: 0,
      source: "none",
      fromCache: false,
      estimatedRarity: true,
    };

    const evaluation: AnswerEvaluation = {
      verdict: "rejected",
      canonicalAnswer: null,
      categoryMatch: false,
      factualConfidence: 1,
      rarityScore: null,
      depthGained: null,
      rarityTier: null,
      rarityTierId: null,
      explanation: outcome.explanation,
      evidence: [],
      source: "none",
      evaluationVersion: EVALUATION_VERSION,
    };

    return finalizeLocked(outcome, evaluation, state.attemptsCount, state.rejectedGuesses);
  }

  // Hybrid evaluation: curated set -> verified cache -> controlled AI fallback
  const evaluation = await evaluateOpenEndedAnswer({
    question,
    rawAnswer,
    rejectedBefore: state.rejectedGuesses,
  });

  if (
    evaluation.verdict === "accepted" &&
    evaluation.rarityScore !== null &&
    evaluation.rarityTierId !== null &&
    evaluation.rarityTier !== null
  ) {
    const attemptsCount = state.attemptsCount + 1;
    const depthGained = depthFromScore(evaluation.rarityScore);
    const outcome: ShotOutcome = {
      index: state.currentIndex,
      questionId: question.id,
      prompt: question.prompt,
      scope: question.scope,
      difficulty: question.difficulty,
      status: "accepted",
      submittedAnswer: rawAnswer,
      matchedCanonical: evaluation.canonicalAnswer ?? rawAnswer,
      rarityScore: evaluation.rarityScore,
      depthGained,
      rarityTierId: evaluation.rarityTierId,
      rarityLabel: evaluation.rarityTier,
      points: evaluation.rarityScore,
      attemptsCount,
      rejectedGuesses: state.rejectedGuesses,
      explanation: evaluation.explanation,
      evidence: evaluation.evidence,
      exampleAnswers: question.exampleAnswers,
      evidenceSources: question.evidenceSources,
      factualConfidence: evaluation.factualConfidence,
      source: evaluation.source,
      fromCache: Boolean(evaluation.fromCache),
      estimatedRarity: true,
    };

    return finalizeLocked(outcome, evaluation, attemptsCount, state.rejectedGuesses);
  }

  if (evaluation.verdict === "rejected") {
    const attemptsCount = state.attemptsCount + 1;
    const rejectedGuesses = rawAnswer
      ? [...state.rejectedGuesses, rawAnswer].slice(-12)
      : state.rejectedGuesses;

    const updatedPayload: MatchPayload = {
      ...state,
      attemptsCount,
      rejectedGuesses,
    };

    const bestPickScore = state.outcomes.reduce(
      (max, item) => (item.points > max ? item.points : max),
      0,
    );

    const response: SubmitShotResponse = {
      matchId: state.matchId,
      matchToken: signMatchToken(updatedPayload),
      evaluation,
      locked: false,
      outcome: null,
      attemptsCount,
      rejectedGuesses,
      previewEndsAt: state.previewEndsAt,
      deadlineAt: state.deadlineAt,
      serverNow,
      score: state.score,
      depthMeters: depthFromScore(state.score),
      bestPickScore,
      isLastQuestion,
      completed: false,
      summary: null,
    };

    return NextResponse.json(response);
  }

  // Uncertain / provider fallback failure — credit back latency fairly, never fabricate points
  const elapsedEvalMs = Math.max(0, Date.now() - serverNow);
  const compensatedDeadlineAt =
    evaluation.errorCode &&
    evaluation.errorCode !== "empty_answer" &&
    evaluation.errorCode !== "low_confidence"
      ? state.deadlineAt + Math.min(elapsedEvalMs + 3000, 15_000)
      : state.deadlineAt + Math.min(elapsedEvalMs, 5000);

  const updatedPayload: MatchPayload = {
    ...state,
    deadlineAt: compensatedDeadlineAt,
  };

  const bestPickScore = state.outcomes.reduce(
    (max, item) => (item.points > max ? item.points : max),
    0,
  );

  const response: SubmitShotResponse = {
    matchId: state.matchId,
    matchToken: signMatchToken(updatedPayload),
    evaluation,
    locked: false,
    outcome: null,
    attemptsCount: state.attemptsCount,
    rejectedGuesses: state.rejectedGuesses,
    previewEndsAt: state.previewEndsAt,
    deadlineAt: compensatedDeadlineAt,
    serverNow: Date.now(),
    score: state.score,
    depthMeters: depthFromScore(state.score),
    bestPickScore,
    isLastQuestion,
    completed: false,
    summary: null,
  };

  return NextResponse.json(response);
}
