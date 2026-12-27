"use client";

import { useEffect, useRef, useState } from "react";
import { depthFromScore, formatDepth, getRarityTierById } from "@/lib/rarity";
import type { ShotOutcome } from "@/lib/types";
import { ClockPixelIcon, CrossPixelIcon } from "./PixelIcons";
import { RarityTierIcon } from "./RarityTierIcons";

type AnswerFeedbackCardProps = {
  outcome: ShotOutcome;
  previousDepthMeters: number;
  newDepthMeters: number;
  isLastQuestion: boolean;
  isAdvancing: boolean;
  onContinue: () => void;
};

export function AnswerFeedbackCard({
  outcome,
  previousDepthMeters,
  newDepthMeters,
  isLastQuestion,
  isAdvancing,
  onContinue,
}: AnswerFeedbackCardProps) {
  const continueRef = useRef<HTMLButtonElement>(null);
  const [animatedGain, setAnimatedGain] = useState<number>(outcome.depthGained > 0 ? 0 : 0);

  useEffect(() => {
    continueRef.current?.focus();
  }, [outcome.questionId]);

  // Smooth rapid numeric count-up for "DESCENDING 850 METRES"
  useEffect(() => {
    if (outcome.depthGained <= 0) return;
    const target = outcome.depthGained;
    const start = performance.now();
    const duration = 520;
    let raf = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedGain(Math.round(target * eased));
      if (progress < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [outcome.depthGained, outcome.questionId]);

  const tier = getRarityTierById(outcome.rarityTierId);
  const isAccepted = outcome.status === "accepted";
  const isUnjudged = outcome.status === "unjudged";
  const isCrown = outcome.rarityTierId === "one-in-a-frillion";

  const accentColor =
    isAccepted && tier
      ? tier.color
      : isUnjudged
        ? "#ffd166"
        : "#ff5272";

  const sourceBadge =
    outcome.source === "curated"
      ? "CURATED SET"
      : outcome.source === "cache"
        ? "VERIFIED CACHE"
        : outcome.source === "ai-fallback"
          ? "AI VERIFIED"
          : null;

  return (
    <div
      className="animate-dive-drop pixel-notch-md relative w-full max-w-xl bg-[#06111e]/92 p-5 sm:p-6"
      style={
        {
          "--notch-border": accentColor,
          boxShadow: isCrown
            ? "0 -3px 0 0 #ffd166, 0 3px 0 0 #ffd166, -3px 0 0 0 #ffd166, 3px 0 0 0 #ffd166, 0 0 42px rgba(255,209,102,0.32)"
            : undefined,
        } as React.CSSProperties
      }
    >
      {/* Dramatic Rarity Tier + Depth Sequence */}
      <div className="flex flex-col items-center border-b-2 border-[#17334b] pb-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center border-2 bg-[#040d18]"
            style={{ borderColor: accentColor }}
          >
            {isAccepted && tier ? (
              <RarityTierIcon tierId={tier.id} className="h-11 w-11" />
            ) : isUnjudged ? (
              <ClockPixelIcon className="h-7 w-7 text-[#ffd166]" />
            ) : (
              <CrossPixelIcon className="h-7 w-7 text-[#ff5272]" />
            )}
          </div>

          <div>
            <div
              className="font-pixel text-base tracking-[0.14em] sm:text-xl"
              style={{ color: accentColor }}
            >
              {isAccepted && tier
                ? tier.shortLabel
                : outcome.status === "expired"
                  ? "TIME EXPIRED"
                  : isUnjudged
                    ? "UNJUDGED"
                    : "SKIPPED"}
            </div>
            <div className="font-pixel mt-1 text-xs text-[#f4fbff] sm:text-sm">
              {isAccepted
                ? `+${outcome.points} POINTS`
                : "+0 POINTS"}
            </div>
            <div className="font-mono-ui mt-1 text-xs font-semibold tracking-wider" style={{ color: accentColor }}>
              {isAccepted
                ? `DESCENDING ${animatedGain.toLocaleString("en-US")} METRES`
                : "NO DESCENT THIS PROMPT"}
            </div>
          </div>
        </div>

        <div className="mt-3 shrink-0 text-center sm:mt-0 sm:text-right">
          <div className="font-mono-ui text-[9px] tracking-[0.18em] text-[#7c9bb3]">
            TOTAL DEPTH
          </div>
          <div className="font-pixel text-lg text-[#f4fbff] sm:text-xl">
            {formatDepth(newDepthMeters)}
          </div>
          {isAccepted && (
            <div className="font-mono-ui text-[10px] text-[#7ba6ba]">
              from {formatDepth(previousDepthMeters)}
            </div>
          )}
        </div>
      </div>

      {/* Matched canonical answer & verification source */}
      {isAccepted && outcome.matchedCanonical && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-2 border-[#1b3a54] bg-[#040d18] px-4 py-2.5">
          <div>
            <div className="font-mono-ui text-[9px] uppercase tracking-wider text-[#6f90a8]">
              Canonical answer
            </div>
            <div className="text-lg font-bold text-[#f4fbff]">
              {outcome.matchedCanonical}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {isCrown && (
              <span className="font-pixel border border-[#ffd166] bg-[#2a210d] px-2 py-0.5 text-[9px] text-[#ffd166]">
                CROWN JEWEL
              </span>
            )}
            {sourceBadge && (
              <span className="font-mono-ui border border-[#2d5370] px-2 py-0.5 text-[9px] text-[#8ab4c9]">
                {sourceBadge}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Contextual explanation & evidence */}
      <p className="mt-3.5 text-sm leading-relaxed text-[#cfe3f0] sm:text-[15px]">
        {outcome.explanation}
      </p>

      {!isAccepted && outcome.exampleAnswers.length > 0 && (
        <div className="mt-3.5 border border-[#1d3b54] bg-[#040d18] px-3 py-2">
          <div className="font-mono-ui text-[9px] tracking-wider text-[#7a9bb3]">
            VALID EXAMPLES
          </div>
          <div className="mt-0.5 text-xs font-semibold text-[#eaf7fc]">
            {outcome.exampleAnswers.join("  ·  ")}
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-ui text-[10px] text-[#6d8ba3]">
          {isAccepted
            ? `${outcome.points} pts × 10m = ${depthFromScore(outcome.points).toLocaleString("en-US")}m deeper`
            : "Press Enter to continue"}
        </span>
        <button
          ref={continueRef}
          type="button"
          disabled={isAdvancing}
          onClick={onContinue}
          className="pixel-btn-primary font-pixel ml-auto w-full cursor-pointer px-6 py-3.5 text-xs tracking-wider sm:w-auto"
        >
          {isAdvancing
            ? "DIVING..."
            : isLastQuestion
              ? "VIEW DESCENT REPORT →"
              : "NEXT PROMPT →"}
        </button>
      </div>
    </div>
  );
}
