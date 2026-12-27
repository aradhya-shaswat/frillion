"use client";

import { useEffect, useRef, useState } from "react";
import { getCategoryById } from "@/data/categories";
import {
  formatDepth,
  getDepthZone,
  getDiveRank,
  getRarityTierById,
} from "@/lib/rarity";
import { buildTextShareSummary, renderResultCardCanvas } from "@/lib/result-card";
import { MAX_DEPTH_METERS, type MatchSummary } from "@/lib/types";
import {
  CategoryPixelIcon,
  CopyPixelIcon,
  DownloadPixelIcon,
  TrophyPixelIcon,
} from "./PixelIcons";
import { RarityTierIcon } from "./RarityTierIcons";

type ResultsViewProps = {
  summary: MatchSummary;
  categoryBest: number;
  onReplay: () => void;
  onReturnHome: () => void;
};

export function ResultsView({
  summary,
  categoryBest,
  onReplay,
  onReturnHome,
}: ResultsViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const category = getCategoryById(summary.categoryId);
  const rank = getDiveRank(summary.totalScore);
  const zone = getDepthZone(summary.totalDepthMeters);
  const isNewBest = summary.totalScore > 0 && summary.totalScore >= categoryBest;
  const totalDepthPct = Math.max(
    0,
    Math.min(100, (summary.totalDepthMeters / MAX_DEPTH_METERS) * 100),
  );

  useEffect(() => {
    const draw = () => {
      if (canvasRef.current) renderResultCardCanvas(canvasRef.current, summary);
    };
    draw();
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(draw);
    }
  }, [summary]);

  const handleDownloadCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderResultCardCanvas(canvas, summary);
    const link = document.createElement("a");
    link.download = `frillion-dive-${summary.categoryId}-${summary.totalDepthMeters}m.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  const handleCopySummary = async () => {
    const text = buildTextShareSummary(summary);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="animate-card-enter mx-auto w-full max-w-4xl space-y-5 px-4 pt-2 pb-16 sm:px-6">
      {/* Main Descent Summary Hero */}
      <section
        className="pixel-notch-md bg-[#071220]/96 p-5 sm:p-7"
        style={{ "--notch-border": zone.color } as React.CSSProperties}
      >
        <div className="flex flex-col items-start justify-between gap-4 border-b-2 border-[#18344c] pb-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center border-2 bg-[#040d18]"
              style={{ borderColor: category.accentColor }}
            >
              <CategoryPixelIcon categoryId={category.id} className="h-10 w-10" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="font-pixel text-[10px] tracking-[0.2em]"
                  style={{ color: category.accentColor }}
                >
                  {category.title.toUpperCase()}
                </span>
                {isNewBest && (
                  <span className="font-pixel border border-[#ffd166] bg-[#2a2310] px-1.5 py-0.5 text-[9px] text-[#ffd166]">
                    DEEPEST DIVE
                  </span>
                )}
              </div>
              <h1
                className="font-pixel mt-1 text-lg tracking-wide sm:text-xl"
                style={{ color: rank.color }}
              >
                {rank.title}
              </h1>
              <p className="font-mono-ui mt-0.5 text-xs text-[#91aec4]">{rank.subtitle}</p>
            </div>
          </div>

          <div className="shrink-0 text-left sm:text-right">
            <div className="font-mono-ui text-[10px] tracking-[0.2em] text-[#7fc8d9]">
              FINAL DEPTH
            </div>
            <div className="font-pixel text-4xl leading-none text-[#4dd4f0] sm:text-5xl">
              {formatDepth(summary.totalDepthMeters)}
            </div>
            <div className="font-pixel mt-1 text-sm text-[#ff5272]">
              {summary.totalScore} / {summary.maxPossibleScore} PTS
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="border-2 border-[#1b3952] bg-[#040d18] p-3">
            <div className="font-mono-ui text-[9px] text-[#7390a6]">ANSWERED</div>
            <div className="font-pixel mt-1 text-xl text-[#52e3a8]">
              {summary.acceptedCount}
              <span className="text-xs text-[#5e7c94]">/7</span>
            </div>
          </div>

          <div className="border-2 border-[#1b3952] bg-[#040d18] p-3">
            <div className="font-mono-ui text-[9px] text-[#7390a6]">ZONE REACHED</div>
            <div className="font-pixel mt-1 text-xs leading-snug" style={{ color: zone.color }}>
              {zone.label}
            </div>
          </div>

          <div className="border-2 border-[#2a4e6b] bg-[#061423] p-3">
            <div className="font-mono-ui text-[9px] text-[#7ee8fa]">BEST ANSWER</div>
            <div className="mt-1 truncate text-sm font-bold text-[#f4fbff]">
              {summary.highestScoringAnswer?.matchedCanonical ?? "—"}
            </div>
            <div className="font-mono-ui text-[10px] text-[#7ee8fa]">
              {summary.highestScoringAnswer
                ? `+${summary.highestScoringAnswer.points} pts · ${summary.highestScoringAnswer.depthGained}m`
                : "0 pts"}
            </div>
          </div>

          <div
            className="border-2 p-3"
            style={{
              borderColor: summary.foundOneInAFrillion ? "#ffd166" : "#2b4257",
              backgroundColor: summary.foundOneInAFrillion ? "#1d180b" : "#040d18",
            }}
          >
            <div
              className="font-mono-ui flex items-center gap-1 text-[9px]"
              style={{ color: summary.foundOneInAFrillion ? "#ffd166" : "#7e9ab0" }}
            >
              <TrophyPixelIcon className="h-3 w-3" />
              1 IN A FRILLION
            </div>
            <div
              className="font-pixel mt-1.5 text-xs"
              style={{ color: summary.foundOneInAFrillion ? "#ffd166" : "#6c879e" }}
            >
              {summary.foundOneInAFrillion ? "FOUND!" : "NOT FOUND"}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="pixel-btn-coral font-pixel flex-1 cursor-pointer px-5 py-3.5 text-xs tracking-wider sm:flex-none"
          >
            DIVE AGAIN
          </button>
          <button
            type="button"
            onClick={onReturnHome}
            className="pixel-btn-primary font-pixel flex-1 cursor-pointer px-5 py-3.5 text-xs tracking-wider sm:flex-none"
          >
            CATEGORIES
          </button>
        </div>
      </section>

      {/* Visual Vertical Depth Summary */}
      <section className="pixel-frame-subtle p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-pixel text-xs tracking-wider text-[#4dd4f0] sm:text-sm">
            VERTICAL DESCENT SUMMARY (0m → {formatDepth(MAX_DEPTH_METERS)})
          </h2>
          <span className="font-mono-ui text-[10px] text-[#7ca0b8]">
            {summary.totalScore} pts × 10m = {summary.totalDepthMeters.toLocaleString("en-US")}m
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[120px_1fr]">
          {/* Proportional vertical cumulative depth shaft */}
          <div className="hidden flex-col items-center md:flex">
            <span className="font-mono-ui mb-1 text-[9px] text-[#7fc8d9]">SURFACE (0m)</span>
            <div className="relative h-72 w-10 border-2 border-[#1e4961] bg-[#040d18]">
              <div
                className="absolute inset-x-0 top-0"
                style={{
                  height: `${totalDepthPct}%`,
                  background:
                    "linear-gradient(180deg, #7fc8d9 0%, #4dd4f0 25%, #52e3a8 52%, #ff5272 80%, #ffd166 100%)",
                }}
              />
              <span
                className="absolute -right-2 left-0 h-[3px] bg-[#ffffff]"
                style={{ top: `${totalDepthPct}%` }}
              />
            </div>
            <span className="font-mono-ui mt-1 text-[9px] text-[#ffd166]">
              -7,000m MAX
            </span>
          </div>

          {/* All 7 descent contribution rows */}
          <div className="space-y-2">
            {summary.outcomes.map((item, idx) => {
              const tier = getRarityTierById(item.rarityTierId);
              const isExpanded = expandedId === item.questionId;
              const accent =
                item.status === "accepted" && tier
                  ? tier.color
                  : item.status === "unjudged"
                    ? "#ffd166"
                    : "#ff5272";
              const barWidthPct = Math.max(0, Math.min(100, (item.depthGained / 1000) * 100));

              return (
                <div
                  key={item.questionId}
                  className="border-2 border-[#18334a] bg-[#040d18] hover:border-[#2c5778]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.questionId)}
                    className="flex w-full cursor-pointer items-center gap-3 p-3 text-left"
                  >
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center border-2"
                      style={{ borderColor: accent }}
                    >
                      {item.status === "accepted" && tier ? (
                        <RarityTierIcon tierId={tier.id} className="h-6 w-6" />
                      ) : (
                        <span className="font-pixel text-[10px]" style={{ color: accent }}>
                          {item.status === "unjudged" ? "?" : "×"}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-[10px]">
                        <span style={{ color: accent }}>
                          QUESTION 0{idx + 1} ·{" "}
                          {item.status === "accepted" && tier
                            ? tier.shortLabel
                            : item.rarityLabel.toUpperCase()}
                        </span>
                        <span className="text-[#f4fbff]">
                          +{item.points} · {item.depthGained}m
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full bg-[#0d1f30]">
                        <div
                          className="h-full"
                          style={{
                            width: `${item.depthGained > 0 ? Math.max(8, barWidthPct) : 0}%`,
                            backgroundColor: accent,
                          }}
                        />
                      </div>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono-ui text-[11px] text-[#9ec0d4]">
                        <span className="truncate">
                          {item.status === "accepted"
                            ? item.matchedCanonical
                            : item.status === "unjudged"
                              ? "Saved / unjudged"
                              : "No descent"}
                        </span>
                        <span className="text-[10px] text-[#6d8ea6]">
                          {item.attemptsCount > 0
                            ? `${item.attemptsCount} ${item.attemptsCount === 1 ? "try" : "tries"}`
                            : "0 tries"}
                        </span>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="space-y-1.5 border-t border-[#173047] bg-[#030a13] px-4 py-3 text-xs text-[#b7cfdf]">
                      <div className="font-semibold text-[#edf7fb]">{item.prompt}</div>
                      <p>{item.explanation}</p>
                      {item.rejectedGuesses.length > 0 && (
                        <div className="font-mono-ui text-[11px] text-[#d18fa0]">
                          Rejected tries: {item.rejectedGuesses.join(", ")}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shareable Pixel-Art Descent Card */}
      <section className="pixel-frame-subtle p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-pixel text-xs tracking-wider text-[#ff6b86] sm:text-sm">
              SHAREABLE DESCENT CARD
            </h2>
            <p className="font-mono-ui mt-0.5 text-[11px] text-[#8ea8bd]">
              Export your pixel-art dive card as PNG or copy a compact summary.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadCard}
              className="pixel-btn-primary font-pixel inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-[11px]"
            >
              <DownloadPixelIcon className="h-3.5 w-3.5" />
              {downloaded ? "SAVED PNG" : "DOWNLOAD CARD"}
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex cursor-pointer items-center gap-2 border-2 border-[#2f526e] bg-[#0e1d30] px-4 py-2.5 font-pixel text-[11px] text-[#eef9fc] hover:border-[#4dd4f0]"
            >
              <CopyPixelIcon className="h-3.5 w-3.5" />
              {copied ? "COPIED" : "COPY SUMMARY"}
            </button>
          </div>
        </div>

        <div className="overflow-hidden border-2 border-[#1d394f] bg-[#030a13]">
          <canvas
            ref={canvasRef}
            className="pixelated block h-auto w-full"
            aria-label={`Frillion descent card: ${formatDepth(summary.totalDepthMeters)} and ${summary.totalScore} points`}
          />
        </div>
      </section>
    </div>
  );
}
