import { NextResponse } from "next/server";
import { isValidCategoryId } from "@/data/categories";
import { getAllQuestions } from "@/lib/ai/question-store";
import { getRuntimeProviderStatus } from "@/lib/ai/runtime-judge";
import { generateMatchQuestions, toClientQuestion } from "@/lib/round-engine";
import { createMatchId, signMatchToken } from "@/lib/session";
import {
  DEFAULT_TIME_LIMIT_SECONDS,
  MATCH_QUESTION_COUNT,
  READING_PREVIEW_SECONDS,
  type MatchPayload,
  type StartMatchResponse,
} from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = body as { categoryId?: unknown; recentQuestionIds?: unknown };
  if (typeof parsed.categoryId !== "string" || !isValidCategoryId(parsed.categoryId)) {
    return NextResponse.json({ error: "Unknown category." }, { status: 400 });
  }

  const recentQuestionIds = Array.isArray(parsed.recentQuestionIds)
    ? parsed.recentQuestionIds
        .filter((item): item is string => typeof item === "string")
        .slice(0, 30)
    : [];

  const questions = generateMatchQuestions({
    allQuestions: getAllQuestions(),
    categoryId: parsed.categoryId,
    count: MATCH_QUESTION_COUNT,
    recentQuestionIds,
  });

  const firstQuestion = questions[0];
  const serverNow = Date.now();
  const previewEndsAt = serverNow + READING_PREVIEW_SECONDS * 1000;
  const deadlineAt = previewEndsAt + DEFAULT_TIME_LIMIT_SECONDS * 1000;
  const matchId = createMatchId();

  const payload: MatchPayload = {
    matchId,
    categoryId: parsed.categoryId,
    questionIds: questions.map((q) => q.id),
    currentIndex: 0,
    awaitingNext: false,
    questionLocked: false,
    previewEndsAt,
    deadlineAt,
    attemptsCount: 0,
    rejectedGuesses: [],
    score: 0,
    outcomes: [],
    createdAt: serverNow,
  };

  const response: StartMatchResponse = {
    matchId,
    matchToken: signMatchToken(payload),
    categoryId: parsed.categoryId,
    question: toClientQuestion(firstQuestion, 0, MATCH_QUESTION_COUNT),
    previewEndsAt,
    deadlineAt,
    serverNow,
    score: 0,
    depthMeters: 0,
    providerStatus: getRuntimeProviderStatus(),
  };

  return NextResponse.json(response);
}
