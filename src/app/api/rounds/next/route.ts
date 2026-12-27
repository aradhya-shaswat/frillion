import { NextResponse } from "next/server";
import { getQuestionById } from "@/lib/ai/question-store";
import { depthFromScore } from "@/lib/rarity";
import { toClientQuestion } from "@/lib/round-engine";
import { signMatchToken, verifyMatchToken } from "@/lib/session";
import {
  DEFAULT_TIME_LIMIT_SECONDS,
  READING_PREVIEW_SECONDS,
  type MatchPayload,
  type NextPromptResponse,
} from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = body as { matchToken?: unknown; roundToken?: unknown };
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

  if (!state.awaitingNext) {
    return NextResponse.json(
      { error: "Lock in the current prompt before descending." },
      { status: 409 },
    );
  }

  const nextIndex = state.currentIndex + 1;
  if (nextIndex >= state.questionIds.length) {
    return NextResponse.json({ error: "Dive already completed." }, { status: 409 });
  }

  const nextQuestionId = state.questionIds[nextIndex];
  const nextQuestion = nextQuestionId ? getQuestionById(nextQuestionId) : undefined;
  if (!nextQuestion) {
    return NextResponse.json({ error: "Next prompt not found." }, { status: 404 });
  }

  const serverNow = Date.now();
  const previewEndsAt = serverNow + READING_PREVIEW_SECONDS * 1000;
  const deadlineAt = previewEndsAt + DEFAULT_TIME_LIMIT_SECONDS * 1000;

  const updatedPayload: MatchPayload = {
    ...state,
    currentIndex: nextIndex,
    awaitingNext: false,
    questionLocked: false,
    attemptsCount: 0,
    rejectedGuesses: [],
    previewEndsAt,
    deadlineAt,
  };

  const response: NextPromptResponse = {
    matchId: state.matchId,
    matchToken: signMatchToken(updatedPayload),
    question: toClientQuestion(nextQuestion, nextIndex, state.questionIds.length),
    previewEndsAt,
    deadlineAt,
    serverNow,
    score: state.score,
    depthMeters: depthFromScore(state.score),
  };

  return NextResponse.json(response);
}
