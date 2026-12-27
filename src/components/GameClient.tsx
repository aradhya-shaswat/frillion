"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getCategoryById } from "@/data/categories";
import {
  depthFromScore,
  formatDepth,
  getDepthZone,
  getRarityTierById,
} from "@/lib/rarity";
import { playSfx } from "@/lib/sound";
import {
  clearPlayerStats,
  loadPlayerStats,
  recordCompletedMatch,
  updateLastCategory,
  updateSoundPreference,
} from "@/lib/storage";
import { notifyPlayerStatsChanged, usePlayerStats } from "@/lib/use-player-stats";
import {
  DEFAULT_TIME_LIMIT_SECONDS,
  MATCH_QUESTION_COUNT,
  READING_PREVIEW_SECONDS,
  type AnswerEvaluation,
  type CategoryId,
  type ClientQuestion,
  type MatchSummary,
  type NextPromptResponse,
  type RarityTierId,
  type RuntimeProviderStatus,
  type ShotOutcome,
  type StartMatchResponse,
  type SubmitShotResponse,
} from "@/lib/types";
import { AnswerFeedbackCard } from "./AnswerFeedbackCard";
import { DeepDiveScene } from "./DeepDiveScene";
import { DepthMeter } from "./DepthMeter";
import { CategoryPixelIcon, MenuPixelIcon, SoundPixelIcon } from "./PixelIcons";
import { RarityTierIcon } from "./RarityTierIcons";
import { ResultsView } from "./ResultsView";
import { ScanlineOverlay } from "./ScanlineOverlay";
import { StatsDrawer } from "./StatsDrawer";
import { TimerBadge } from "./TimerBadge";

type Phase = "loading" | "preview" | "playing" | "diving" | "feedback" | "results" | "error";

function getDiveDurationMs(points: number): number {
  if (points >= 100) return 2250;
  if (points >= 85) return 1900;
  if (points >= 60) return 1650;
  if (points >= 30) return 1450;
  if (points >= 15) return 1250;
  return 1150;
}

function getDiveIntensity(points: number): number {
  if (points >= 100) return 1;
  if (points >= 85) return 0.85;
  if (points >= 60) return 0.68;
  if (points >= 30) return 0.5;
  if (points >= 15) return 0.35;
  return 0.25;
}

export function GameClient({ categoryId }: { categoryId: CategoryId }) {
  const router = useRouter();
  const category = getCategoryById(categoryId);
  const stats = usePlayerStats();

  const [phase, setPhase] = useState<Phase>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [matchToken, setMatchToken] = useState<string>("");
  const [currentQuestion, setCurrentQuestion] = useState<ClientQuestion | null>(null);
  const [outcomes, setOutcomes] = useState<ShotOutcome[]>([]);
  const [latestOutcome, setLatestOutcome] = useState<ShotOutcome | null>(null);
  const [previousDepthMeters, setPreviousDepthMeters] = useState<number>(0);
  const [cameraDepthMeters, setCameraDepthMeters] = useState<number>(0);
  const [diveTargetDepth, setDiveTargetDepth] = useState<number>(0);
  const [lastAttemptEval, setLastAttemptEval] = useState<AnswerEvaluation | null>(null);
  const [rejectedGuesses, setRejectedGuesses] = useState<string[]>([]);
  const [attemptsCount, setAttemptsCount] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [scorePopKey, setScorePopKey] = useState<number>(0);
  const [summary, setSummary] = useState<MatchSummary | null>(null);
  const [providerStatus, setProviderStatus] = useState<RuntimeProviderStatus | null>(null);
  const [answerInput, setAnswerInput] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isAdvancing, setIsAdvancing] = useState<boolean>(false);
  const [previewSecondsLeft, setPreviewSecondsLeft] = useState<number>(READING_PREVIEW_SECONDS);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(DEFAULT_TIME_LIMIT_SECONDS);
  const [previewEndsAt, setPreviewEndsAt] = useState<number>(0);
  const [deadlineAt, setDeadlineAt] = useState<number>(0);
  const [descendingKey, setDescendingKey] = useState<number>(0);
  const [shakeKey, setShakeKey] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const answerInputRef = useRef<string>("");
  const clockOffsetRef = useRef<number>(0);
  const submittingRef = useRef<boolean>(false);
  const timeoutFiredRef = useRef<boolean>(false);
  const lastTickSecondRef = useRef<number>(DEFAULT_TIME_LIMIT_SECONDS);
  const pendingSummaryRef = useRef<MatchSummary | null>(null);
  const soundEnabledRef = useRef<boolean>(stats.soundEnabled);

  // Single source of truth: target depth = score * 10m; displayDepth rolls smoothly during plunge
  const depthMeters = depthFromScore(score);
  const displayDepthMeters = phase === "diving" ? cameraDepthMeters : depthMeters;
  const zone = getDepthZone(displayDepthMeters);
  const divePoints = latestOutcome?.points ?? 0;
  const diveIntensity = getDiveIntensity(divePoints);

  useEffect(() => {
    soundEnabledRef.current = stats.soundEnabled;
  }, [stats.soundEnabled]);

  useEffect(() => {
    answerInputRef.current = answerInput;
  }, [answerInput]);

  const applyNewPrompt = (data: {
    matchToken: string;
    question: ClientQuestion;
    previewEndsAt: number;
    deadlineAt: number;
    serverNow: number;
  }) => {
    clockOffsetRef.current = data.serverNow - Date.now();
    setMatchToken(data.matchToken);
    setCurrentQuestion(data.question);
    setPreviewEndsAt(data.previewEndsAt);
    setDeadlineAt(data.deadlineAt);
    setPreviewSecondsLeft(data.question.previewSeconds);
    setSecondsRemaining(data.question.timeLimit);
    lastTickSecondRef.current = data.question.timeLimit;
    setAnswerInput("");
    setLatestOutcome(null);
    setLastAttemptEval(null);
    setRejectedGuesses([]);
    setAttemptsCount(0);
    submittingRef.current = false;
    timeoutFiredRef.current = false;
    setPhase("preview");
  };

  const startNewDive = async () => {
    setPhase("loading");
    setErrorMessage(null);
    setOutcomes([]);
    setLatestOutcome(null);
    setPreviousDepthMeters(0);
    setCameraDepthMeters(0);
    setDiveTargetDepth(0);
    setSummary(null);
    pendingSummaryRef.current = null;
    setScore(0);
    setDescendingKey(0);
    setIsSubmitting(false);
    setIsAdvancing(false);

    const currentStats = loadPlayerStats();
    soundEnabledRef.current = currentStats.soundEnabled;
    updateLastCategory(categoryId);
    notifyPlayerStatsChanged();

    try {
      const response = await fetch("/api/rounds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryId,
          recentQuestionIds: currentStats.recentQuestionIdsByCategory[categoryId] ?? [],
        }),
      });
      const data = (await response.json()) as StartMatchResponse & { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Failed to begin dive.");

      setProviderStatus(data.providerStatus);
      applyNewPrompt(data);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not start dive.");
      setPhase("error");
    }
  };

  // Strict-Mode-safe initial dive loader using AbortController
  useEffect(() => {
    const controller = new AbortController();
    const currentStats = loadPlayerStats();
    soundEnabledRef.current = currentStats.soundEnabled;
    updateLastCategory(categoryId);
    notifyPlayerStatsChanged();

    fetch("/api/rounds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        categoryId,
        recentQuestionIds: currentStats.recentQuestionIdsByCategory[categoryId] ?? [],
      }),
    })
      .then(async (response) => {
        const data = (await response.json()) as StartMatchResponse & { error?: string };
        if (!response.ok) throw new Error(data.error ?? "Failed to begin dive.");
        if (controller.signal.aborted) return;

        setProviderStatus(data.providerStatus);
        applyNewPrompt(data);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setErrorMessage(err instanceof Error ? err.message : "Could not start dive.");
        setPhase("error");
      });

    return () => controller.abort();
  }, [categoryId]);

  // 3-second reading preview countdown before unlocking the 25s answer timer
  useEffect(() => {
    if (phase !== "preview" || !previewEndsAt) return;

    const tickPreview = () => {
      const serverNow = Date.now() + clockOffsetRef.current;
      const msLeft = previewEndsAt - serverNow;
      if (msLeft <= 0) {
        setPreviewSecondsLeft(0);
        setPhase("playing");
        return;
      }
      setPreviewSecondsLeft(msLeft / 1000);
    };

    tickPreview();
    const id = window.setInterval(tickPreview, 80);
    return () => window.clearInterval(id);
  }, [phase, previewEndsAt]);

  // Autofocus input as soon as the 25s answer phase begins or after a rejected retry
  useEffect(() => {
    if (phase === "playing") {
      const id = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(id);
    }
  }, [phase, currentQuestion?.id, lastAttemptEval]);

  const submitShot = useCallback(
    async (opts: { rawAnswer: string; timedOut?: boolean; skip?: boolean }) => {
      if (submittingRef.current || !currentQuestion || !matchToken) return;
      submittingRef.current = true;
      setIsSubmitting(true);
      setErrorMessage(null);

      try {
        const response = await fetch("/api/rounds/answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            matchToken,
            questionIndex: currentQuestion.index,
            answer: opts.rawAnswer,
            timedOut: Boolean(opts.timedOut),
            skip: Boolean(opts.skip),
          }),
        });

        const data = (await response.json()) as SubmitShotResponse & { error?: string };
        if (!response.ok) throw new Error(data.error ?? "Failed to check answer.");

        clockOffsetRef.current = data.serverNow - Date.now();
        setMatchToken(data.matchToken);
        setDeadlineAt(data.deadlineAt);
        setAttemptsCount(data.attemptsCount);
        setRejectedGuesses(data.rejectedGuesses);

        if (data.locked && data.outcome) {
          const prevDepth = depthFromScore(score);
          const nextDepth = depthFromScore(data.score);
          setPreviousDepthMeters(prevDepth);
          setDiveTargetDepth(nextDepth);
          setScore(data.score);
          setLatestOutcome(data.outcome);
          setOutcomes((prev) => [...prev, data.outcome!]);
          setLastAttemptEval(null);

          if (data.summary) {
            pendingSummaryRef.current = data.summary;
            recordCompletedMatch(data.summary);
            notifyPlayerStatsChanged();
          }

          if (data.outcome.status === "accepted") {
            setScorePopKey((k) => k + 1);
            setDescendingKey((k) => k + 1);
            if (data.outcome.rarityScore >= 100) {
              playSfx("deep-cut", soundEnabledRef.current);
            } else if (data.outcome.rarityScore >= 60) {
              playSfx("rare", soundEnabledRef.current);
            } else {
              playSfx("correct", soundEnabledRef.current);
            }

            const prefersReduced =
              typeof window !== "undefined" &&
              window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
            if (prefersReduced || nextDepth <= prevDepth) {
              setCameraDepthMeters(nextDepth);
              setPhase("feedback");
            } else {
              setCameraDepthMeters(prevDepth);
              setPhase("diving");
            }
          } else {
            if (data.outcome.status !== "unjudged") {
              playSfx("expired", soundEnabledRef.current);
            }
            setCameraDepthMeters(nextDepth);
            setPhase("feedback");
          }
        } else {
          setLastAttemptEval(data.evaluation);
          if (data.evaluation.verdict === "rejected") {
            setShakeKey((k) => k + 1);
            setAnswerInput("");
            playSfx("incorrect", soundEnabledRef.current);
          }
          submittingRef.current = false;
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Network error while checking answer.",
        );
        submittingRef.current = false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [currentQuestion, matchToken, score],
  );

  // Animate the physical ocean camera plunge smoothly from previousDepthMeters → diveTargetDepth
  useEffect(() => {
    if (phase !== "diving") return;
    const from = previousDepthMeters;
    const to = diveTargetDepth;
    const duration = getDiveDurationMs(divePoints);
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Fast plunge launch, silky deceleration into new depth zone
      const eased = 1 - Math.pow(1 - progress, 3);
      setCameraDepthMeters(from + (to - from) * eased);
      if (progress < 1) {
        raf = window.requestAnimationFrame(frame);
      } else {
        setCameraDepthMeters(to);
        setPhase("feedback");
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.cancelAnimationFrame(raf);
        setCameraDepthMeters(to);
        setPhase("feedback");
      }
    };

    raf = window.requestAnimationFrame(frame);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, previousDepthMeters, diveTargetDepth, divePoints]);

  const handleSkipDive = () => {
    if (phase !== "diving") return;
    setCameraDepthMeters(diveTargetDepth);
    setPhase("feedback");
  };

  // Server-anchored 25-second timer + visibilitychange protection
  useEffect(() => {
    if (phase !== "playing" || !deadlineAt || !currentQuestion) return;

    const tick = () => {
      const serverNow = Date.now() + clockOffsetRef.current;
      const msLeft = deadlineAt - serverNow;
      const secLeft = Math.max(0, msLeft / 1000);
      setSecondsRemaining(secLeft);

      const ceilSec = Math.ceil(secLeft);
      if (ceilSec <= 5 && ceilSec > 0 && ceilSec < lastTickSecondRef.current) {
        lastTickSecondRef.current = ceilSec;
        playSfx("tick", soundEnabledRef.current);
      }

      if (msLeft <= 0 && !timeoutFiredRef.current && !submittingRef.current) {
        timeoutFiredRef.current = true;
        void submitShot({ rawAnswer: answerInputRef.current, timedOut: true });
      }
    };

    tick();
    const interval = window.setInterval(tick, 100);
    const onVisibility = () => tick();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onVisibility);
    };
  }, [phase, deadlineAt, currentQuestion, submitShot]);

  const handleContinue = async () => {
    if (isAdvancing) return;

    if (pendingSummaryRef.current) {
      setSummary(pendingSummaryRef.current);
      setPhase("results");
      playSfx("complete", soundEnabledRef.current);
      return;
    }

    setIsAdvancing(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/rounds/next", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matchToken }),
      });

      const data = (await response.json()) as NextPromptResponse & { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Could not descend to next prompt.");

      applyNewPrompt(data);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load next prompt.");
    } finally {
      setIsAdvancing(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== "playing" || isSubmitting || submittingRef.current) return;
    void submitShot({ rawAnswer: answerInput });
  };

  const handleToggleSound = () => {
    const next = !stats.soundEnabled;
    soundEnabledRef.current = next;
    updateSoundPreference(next);
    notifyPlayerStatsChanged();
    if (next) playSfx("select", true);
  };

  const handleResetStats = () => {
    clearPlayerStats();
    notifyPlayerStatsChanged();
  };

  const activeTierId: RarityTierId | null =
    latestOutcome?.status === "accepted" ? latestOutcome.rarityTierId : null;

  const progressIndex = currentQuestion ? currentQuestion.index : 0;
  const questionTimeLimit = currentQuestion?.timeLimit ?? DEFAULT_TIME_LIMIT_SECONDS;
  const timeBarPct = Math.max(0, Math.min(100, (secondsRemaining / questionTimeLimit) * 100));
  const timerUrgent = phase === "playing" && secondsRemaining <= 5;
  const timerWarn = phase === "playing" && !timerUrgent && secondsRemaining <= 10;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <DeepDiveScene
        variant={phase === "results" ? "home" : "game"}
        depthMeters={displayDepthMeters}
        activeTierId={activeTierId}
        isDiving={phase === "diving"}
        diveIntensity={diveIntensity}
        descendingKey={phase === "diving" || phase === "feedback" ? descendingKey : 0}
      />
      <ScanlineOverlay />

      {/* TOP HUD matching Reference Image 2 symmetry: DEPTH | 7 Slots + PROMPT | SCORE */}
      <header className="relative z-30 mx-auto flex w-full max-w-6xl items-start justify-between gap-2 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="flex h-10 cursor-pointer items-center gap-1.5 border-2 border-[#254b68] bg-[#071220]/94 px-2.5 font-pixel text-[10px] tracking-wider text-[#f4fbff] hover:border-[#4dd4f0]"
          >
            <span className="text-[#4dd4f0]">◄</span>
            <span className="hidden md:inline">FRILLION</span>
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open dive guide and logbook"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border-2 border-[#254b68] bg-[#071220]/94 text-[#dff2f8] hover:border-[#4dd4f0]"
          >
            <MenuPixelIcon className="h-4 w-4" />
          </button>
        </div>

        {phase !== "results" ? (
          <div className="flex flex-1 items-center justify-center gap-2 sm:gap-5">
            {/* DEPTH Notched Panel */}
            <div className="pixel-notch-sm min-w-[84px] bg-[#071220]/95 px-2.5 py-1.5 text-center sm:min-w-[118px] sm:px-4">
              <div className="font-mono-ui text-[8px] tracking-[0.18em] text-[#7fc8d9]">
                DEPTH
              </div>
              <div
                key={`depth-${scorePopKey}`}
                className={`font-pixel text-sm leading-tight text-[#4dd4f0] sm:text-lg ${
                  scorePopKey > 0 ? "animate-score-pop" : ""
                }`}
              >
                {formatDepth(Math.round(displayDepthMeters))}
              </div>
              <div className="font-mono-ui hidden text-[8px] tracking-wider sm:block" style={{ color: zone.color }}>
                {zone.label}
              </div>
            </div>

            {/* Center 7-slot progress bar + category + prompt number */}
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                {Array.from({ length: MATCH_QUESTION_COUNT }).map((_, slotIdx) => {
                  const outcome = outcomes.find((item) => item.index === slotIdx);
                  const isCurrent =
                    (phase === "preview" || phase === "playing") && slotIdx === progressIndex;
                  const slotTier = outcome ? getRarityTierById(outcome.rarityTierId) : null;

                  let bg = "#071220";
                  let border = "#2d516c";
                  if (outcome) {
                    if (outcome.status === "accepted" && slotTier) {
                      bg = slotTier.color;
                      border = slotTier.color;
                    } else if (outcome.status === "unjudged") {
                      bg = "#2b230f";
                      border = "#ffd166";
                    } else {
                      bg = "#381c28";
                      border = "#ff5272";
                    }
                  } else if (isCurrent) {
                    bg = "#ff5272";
                    border = "#ff9fb2";
                  }

                  return (
                    <span
                      key={slotIdx}
                      className="h-3.5 w-3.5 border-2 sm:h-4 sm:w-4"
                      style={{ backgroundColor: bg, borderColor: border }}
                    />
                  );
                })}
              </div>
              <div className="font-mono-ui mt-1 inline-flex items-center gap-1.5 border border-[#254b68] bg-[#071220]/94 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#eaf7fc]">
                <CategoryPixelIcon categoryId={category.id} className="hidden h-3.5 w-3.5 sm:inline-block" />
                <span>
                  {String(Math.min(progressIndex + 1, MATCH_QUESTION_COUNT)).padStart(2, "0")} /{" "}
                  {String(MATCH_QUESTION_COUNT).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* SCORE Notched Panel */}
            <div className="pixel-notch-sm min-w-[78px] bg-[#071220]/95 px-2.5 py-1.5 text-center sm:min-w-[118px] sm:px-4">
              <div className="font-mono-ui text-[8px] tracking-[0.18em] text-[#ff9bb0]">
                SCORE
              </div>
              <div
                key={`score-${scorePopKey}`}
                className={`font-pixel text-sm leading-tight text-[#ff5272] sm:text-lg ${
                  scorePopKey > 0 ? "animate-score-pop" : ""
                }`}
              >
                {score}
                <span className="hidden text-[10px] text-[#5e7c94] sm:inline"> /700</span>
              </div>
              <div className="font-mono-ui hidden text-[8px] tracking-wider text-[#6e8ea6] sm:block">
                {category.shortTitle}
              </div>
            </div>
          </div>
        ) : (
          <div className="pixel-notch-sm bg-[#071220]/95 px-4 py-1.5 font-pixel text-xs tracking-[0.18em] text-[#ffd166]">
            DESCENT REPORT
          </div>
        )}

        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={stats.soundEnabled ? "Mute sound" : "Enable sound"}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-2 border-[#254b68] bg-[#071220]/94 text-[#dff2f8] hover:border-[#4dd4f0]"
        >
          <SoundPixelIcon muted={!stats.soundEnabled} className="h-4 w-4" />
        </button>
      </header>

      {/* Mobile Depth Bar */}
      {phase !== "results" && phase !== "loading" && (
        <div className="lg:hidden">
          <DepthMeter depthMeters={displayDepthMeters} score={score} outcomes={outcomes} />
        </div>
      )}

      {/* Desktop Live Vertical Depth Meter */}
      {phase !== "results" && (
        <div className="hidden lg:block">
          <DepthMeter depthMeters={displayDepthMeters} score={score} outcomes={outcomes} />
        </div>
      )}

      {/* MAIN DIVE STAGE */}
      <main
        className={`relative z-20 flex flex-1 flex-col ${
          phase === "results"
            ? "justify-start pt-4"
            : "items-center justify-center px-4 pt-6 pb-28 sm:px-6 sm:pb-32 lg:pr-32"
        }`}
      >
        {phase === "loading" && (
          <div
            className="pixel-notch-md bg-[#071220]/95 px-8 py-7 text-center"
            style={{ "--notch-border": "#4dd4f0" } as React.CSSProperties}
          >
            <div className="font-pixel text-xs tracking-[0.22em] text-[#7ee8fa]">
              PREPARING DIVE...
            </div>
            <p className="font-mono-ui mt-2 text-xs text-[#8ea8bd]">
              Loading 7 open-ended {category.title} prompts
            </p>
          </div>
        )}

        {phase === "error" && (
          <div
            className="pixel-notch-md w-full max-w-md bg-[#071220]/95 p-6 text-center"
            style={{ "--notch-border": "#ff5272" } as React.CSSProperties}
          >
            <div className="font-pixel text-sm text-[#ff5272]">DIVE INTERRUPTED</div>
            <p className="font-mono-ui mt-2 text-xs text-[#b5cde0]">
              {errorMessage ?? "Could not reach the game server."}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => void startNewDive()}
                className="pixel-btn-coral font-pixel cursor-pointer px-4 py-2.5 text-xs"
              >
                RETRY
              </button>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="pixel-btn-primary font-pixel cursor-pointer px-4 py-2.5 text-xs"
              >
                SURFACE
              </button>
            </div>
          </div>
        )}

        {(phase === "preview" || phase === "playing") && currentQuestion && (
          <div className="w-full max-w-2xl space-y-3">
            <div
              key={shakeKey}
              className={`pixel-notch-md bg-[#081321]/95 p-5 sm:p-8 ${
                shakeKey > 0 && phase === "playing"
                  ? "animate-card-shake"
                  : "animate-card-enter"
              }`}
              style={
                {
                  "--notch-border":
                    phase === "preview"
                      ? "#4dd4f0"
                      : lastAttemptEval?.verdict === "rejected"
                        ? "#ff5272"
                        : category.accentColor,
                } as React.CSSProperties
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-pixel text-[10px] tracking-[0.18em] text-[#ff6b86]">
                  PROMPT {String(currentQuestion.index + 1).padStart(2, "0")} OF{" "}
                  {String(MATCH_QUESTION_COUNT).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  {phase === "preview" && (
                    <span className="font-pixel border border-[#4dd4f0] bg-[#0d283b] px-2 py-0.5 text-[9px] text-[#83ecff]">
                      READING · {Math.max(1, Math.ceil(previewSecondsLeft))}
                    </span>
                  )}
                  {phase === "playing" && attemptsCount > 0 && (
                    <span className="font-mono-ui border border-[#ff5272] bg-[#2a121c] px-1.5 py-0.5 text-[10px] text-[#ff9bb0]">
                      TRY #{attemptsCount + 1}
                    </span>
                  )}
                  <span
                    className="font-mono-ui border px-1.5 py-0.5 text-[10px] uppercase tracking-wider"
                    style={{
                      borderColor:
                        currentQuestion.difficulty === "hard"
                          ? "#ff5272"
                          : currentQuestion.difficulty === "medium"
                            ? "#ffd166"
                            : "#52e3a8",
                      color:
                        currentQuestion.difficulty === "hard"
                          ? "#ff7e96"
                          : currentQuestion.difficulty === "medium"
                            ? "#ffd166"
                            : "#52e3a8",
                    }}
                  >
                    {currentQuestion.difficulty}
                  </span>
                </div>
              </div>

              <h1 className="mt-4 text-xl font-bold leading-snug text-[#f4fbff] sm:text-2xl md:text-[27px]">
                {currentQuestion.prompt}
              </h1>

              <p className="font-mono-ui mt-4 text-[11px] leading-relaxed text-[#72b5c9]">
                ▼ {currentQuestion.scope} ▼
              </p>

              {/* 3-second reading preview bar */}
              {phase === "preview" && (
                <div className="mt-4 space-y-1.5">
                  <div className="h-2 w-full border border-[#24516e] bg-[#040d18]">
                    <div
                      className="h-full bg-[#4dd4f0] transition-[width] duration-75 linear"
                      style={{
                        width: `${Math.max(
                          0,
                          Math.min(100, (previewSecondsLeft / READING_PREVIEW_SECONDS) * 100),
                        )}%`,
                      }}
                    />
                  </div>
                  <div className="font-mono-ui text-[10px] text-[#7fc8d9]">
                    3-second reading preview — input unlocks when timer starts.
                  </div>
                </div>
              )}

              {/* Inline rejected / uncertain retry toast */}
              {phase === "playing" &&
                lastAttemptEval &&
                lastAttemptEval.verdict !== "accepted" && (
                  <div
                    role="alert"
                    className="mt-4 border-2 px-3.5 py-2.5 font-mono-ui text-xs"
                    style={{
                      borderColor:
                        lastAttemptEval.verdict === "rejected" ? "#ff5272" : "#ffd166",
                      backgroundColor:
                        lastAttemptEval.verdict === "rejected"
                          ? "rgba(42, 16, 26, 0.92)"
                          : "rgba(38, 30, 12, 0.92)",
                      color:
                        lastAttemptEval.verdict === "rejected" ? "#ffb3c1" : "#ffe69e",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-pixel text-[10px] tracking-wider">
                        {lastAttemptEval.verdict === "rejected"
                          ? "NOT ACCEPTED — RETRY BEFORE BUZZER!"
                          : "COULD NOT VERIFY"}
                      </span>
                      {(lastAttemptEval.errorCode === "provider_unconfigured" ||
                        lastAttemptEval.errorCode === "quota_exhausted" ||
                        lastAttemptEval.errorCode === "auth_error") && (
                        <button
                          type="button"
                          onClick={() => void submitShot({ rawAnswer: "", skip: true })}
                          className="font-pixel cursor-pointer border border-[#ffd166] px-2 py-0.5 text-[9px] text-[#ffd166] hover:bg-[#ffd166] hover:text-[#040a12]"
                        >
                          SAVE &amp; NEXT →
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] opacity-95">
                      {lastAttemptEval.explanation}
                    </p>
                  </div>
                )}

              {phase === "playing" && rejectedGuesses.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-ui text-[9px] uppercase tracking-wider text-[#6f8da6]">
                    Tried:
                  </span>
                  {rejectedGuesses.map((guess, idx) => (
                    <span
                      key={`${guess}-${idx}`}
                      className="border border-[#472533] bg-[#1a0f16] px-2 py-0.5 font-mono-ui text-[10px] text-[#d99aa8] line-through"
                    >
                      {guess}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="border-2 border-[#ff5272] bg-[#1f1018]/95 px-4 py-2 font-mono-ui text-xs text-[#ffb0bf]"
              >
                {errorMessage}
              </div>
            )}
          </div>
        )}

        {phase === "diving" && latestOutcome && (
          <button
            type="button"
            onClick={handleSkipDive}
            aria-label="Skip dive animation and view answer details"
            className="animate-banner-pop group flex cursor-pointer flex-col items-center justify-center bg-transparent px-4 py-6 text-center outline-none"
          >
            {(() => {
              const tier = getRarityTierById(latestOutcome.rarityTierId);
              const color = tier?.color ?? "#4dd4f0";
              return (
                <>
                  <div
                    className="mb-3 flex h-20 w-20 items-center justify-center border-2 bg-[#040e1a]/80"
                    style={{
                      borderColor: color,
                      boxShadow: `0 0 36px ${color}66`,
                    }}
                  >
                    {tier && <RarityTierIcon tierId={tier.id} className="h-14 w-14" />}
                  </div>
                  <div
                    className="font-pixel text-2xl tracking-[0.18em] sm:text-4xl"
                    style={{
                      color,
                      textShadow: "0 3px 0 #030a13, 0 0 24px rgba(0,0,0,0.85)",
                    }}
                  >
                    {tier?.label.toUpperCase() ?? "DESCENDING"}
                  </div>
                  <div
                    className="font-pixel mt-2 text-4xl text-[#f4fbff] sm:text-6xl"
                    style={{ textShadow: "0 4px 0 #030a13, 0 0 30px rgba(0,0,0,0.9)" }}
                  >
                    {formatDepth(Math.round(cameraDepthMeters))}
                  </div>
                  <div
                    className="font-mono-ui mt-2 inline-flex items-center gap-2 border px-3 py-1 text-xs font-bold tracking-[0.16em]"
                    style={{
                      borderColor: color,
                      color,
                      backgroundColor: "rgba(4, 14, 26, 0.85)",
                    }}
                  >
                    <span>+{latestOutcome.points} PTS</span>
                    <span>·</span>
                    <span>↓ {latestOutcome.depthGained.toLocaleString("en-US")}M</span>
                  </div>
                  <div className="font-mono-ui mt-3 text-[10px] tracking-[0.18em] text-[#9ec0d4]/80 group-hover:text-white">
                    ▼ DIVING TO {zone.label} · CLICK OR ENTER TO SKIP ▼
                  </div>
                </>
              );
            })()}
          </button>
        )}

        {phase === "feedback" && latestOutcome && (
          <AnswerFeedbackCard
            outcome={latestOutcome}
            previousDepthMeters={previousDepthMeters}
            newDepthMeters={depthMeters}
            isLastQuestion={latestOutcome.index >= MATCH_QUESTION_COUNT - 1}
            isAdvancing={isAdvancing}
            onContinue={() => void handleContinue()}
          />
        )}

        {phase === "results" && summary && (
          <ResultsView
            summary={summary}
            categoryBest={stats.bestByCategory[categoryId] ?? summary.totalScore}
            onReplay={() => void startNewDive()}
            onReturnHome={() => router.push("/")}
          />
        )}
      </main>

      {/* Bottom Abyssal Dive Input Dock (echoing Reference Image 2!) */}
      {(phase === "preview" || phase === "playing") && currentQuestion && (
        <footer className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#122a40] bg-[#030a13]/96 px-3 py-3 sm:px-6 sm:py-4">
          <form
            onSubmit={handleFormSubmit}
            className="mx-auto flex w-full max-w-2xl items-center gap-2.5 sm:gap-3"
          >
            <TimerBadge
              secondsRemaining={phase === "preview" ? questionTimeLimit : secondsRemaining}
              totalSeconds={questionTimeLimit}
            />

            <div className="relative flex-1">
              <label htmlFor="frillion-answer-input" className="sr-only">
                Type one football answer
              </label>
              <input
                ref={inputRef}
                id="frillion-answer-input"
                type="text"
                autoComplete="off"
                autoCapitalize="words"
                spellCheck={false}
                maxLength={100}
                disabled={phase === "preview" || isSubmitting}
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                placeholder={
                  phase === "preview"
                    ? `Reading preview (${Math.max(1, Math.ceil(previewSecondsLeft))}s)...`
                    : "type one answer..."
                }
                className="font-mono-ui h-12 w-full border-2 bg-[#06121f] px-3.5 text-sm text-[#f4fbff] placeholder-[#5e7e96] outline-none transition-colors focus:border-[#83ecff] disabled:opacity-60 sm:h-13 sm:px-4 sm:text-base"
                style={{
                  borderColor: timerUrgent ? "#ff5272" : "#4dd4f0",
                }}
              />
              <div className="pointer-events-none absolute right-[2px] bottom-[2px] left-[2px] h-[3px] bg-[#0e2334]">
                <div
                  className="h-full transition-[width] duration-100 ease-linear"
                  style={{
                    width: `${phase === "preview" ? 100 : timeBarPct}%`,
                    backgroundColor: timerUrgent
                      ? "#ff5272"
                      : timerWarn
                        ? "#ffd166"
                        : "#4dd4f0",
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={phase === "preview" || isSubmitting}
              className="pixel-btn-coral font-pixel h-12 shrink-0 cursor-pointer px-4 text-xs tracking-wider sm:h-13 sm:px-6"
            >
              {isSubmitting ? "..." : phase === "preview" ? "WAIT" : "DIVE"}
            </button>
          </form>
        </footer>
      )}

      <StatsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        stats={stats}
        providerStatus={providerStatus}
        onResetStats={handleResetStats}
      />
    </div>
  );
}
