"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, getCategoryById } from "@/data/categories";
import { RARITY_TIERS, formatDepth, getRarityTierById } from "@/lib/rarity";
import type { PlayerStats, RuntimeProviderStatus } from "@/lib/types";
import { CategoryPixelIcon, ClosePixelIcon, TrophyPixelIcon } from "./PixelIcons";
import { RarityTierIcon } from "./RarityTierIcons";

type StatsDrawerProps = {
  open: boolean;
  onClose: () => void;
  stats: PlayerStats;
  providerStatus?: RuntimeProviderStatus | null;
  onResetStats: () => void;
};

export function StatsDrawer({
  open,
  onClose,
  stats,
  providerStatus = null,
  onResetStats,
}: StatsDrawerProps) {
  const [tab, setTab] = useState<"how" | "stats">("how");
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-[#030a13]/80"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Frillion dive guide and logbook"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-r-2 border-[#4dd4f0] bg-[#071220] text-[#eef9fc] shadow-[8px_0_0_rgba(3,10,19,0.92)]"
      >
        <div className="flex items-center justify-between border-b-2 border-[#1b3a54] px-5 py-4">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5 hover:opacity-85">
            <TrophyPixelIcon className="h-4 w-4 text-[#ffd166]" />
            <span className="font-pixel text-sm tracking-wider text-[#f4fbff]">
              FRILLION
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-[#2b4d66] bg-[#0f1f31] text-[#98b4c9] hover:border-[#4dd4f0] hover:text-white"
          >
            <ClosePixelIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 border-b-2 border-[#1b3a54]">
          <button
            type="button"
            onClick={() => setTab("how")}
            className={`font-pixel cursor-pointer py-3 text-[11px] tracking-wider ${
              tab === "how" ? "bg-[#11263a] text-[#4dd4f0]" : "text-[#6f8da6] hover:text-white"
            }`}
          >
            HOW TO DIVE
          </button>
          <button
            type="button"
            onClick={() => setTab("stats")}
            className={`font-pixel cursor-pointer border-l-2 border-[#1b3a54] py-3 text-[11px] tracking-wider ${
              tab === "stats" ? "bg-[#11263a] text-[#ff5272]" : "text-[#6f8da6] hover:text-white"
            }`}
          >
            LOGBOOK ({stats.totalMatches})
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {tab === "how" ? (
            <>
              <div className="space-y-2">
                <h2 className="font-pixel text-xs tracking-wider text-[#7ee8fa]">
                  REACH 7,000 METRES
                </h2>
                <p className="text-sm leading-relaxed text-[#d7e8f3]">
                  Start at the <strong>SURFACE (0m)</strong> with <strong>0 / 700</strong> points.
                  Each prompt gives you a 3-second reading preview, then 25 seconds to submit a
                  valid answer. Wrong guesses can be retried before the buzzer.
                </p>
                <p className="font-mono-ui text-xs leading-relaxed text-[#8ea8bd]">
                  Every point equals exactly 10 metres descended.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-pixel text-xs tracking-wider text-[#ff5272]">
                  THE SIX RARITY TIERS
                </h3>
                <div className="space-y-1.5 border-2 border-[#1d394f] bg-[#040d18] p-3">
                  {RARITY_TIERS.map((tier) => (
                    <div
                      key={tier.id}
                      className="flex items-center justify-between border-b border-[#13293c] py-1.5 last:border-b-0"
                    >
                      <div className="flex items-center gap-2.5">
                        <RarityTierIcon tierId={tier.id} className="h-5 w-5 shrink-0" />
                        <div>
                          <div className="font-mono-ui text-xs font-semibold" style={{ color: tier.color }}>
                            {tier.label}
                          </div>
                          <div className="font-mono-ui text-[9px] text-[#6d8ea6]">
                            {tier.tagline}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-pixel text-[11px]" style={{ color: tier.color }}>
                          +{tier.score}
                        </div>
                        <div className="font-mono-ui text-[9px] text-[#8ab4c9]">
                          {tier.depthMeters}m
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="font-mono-ui text-[10px] leading-relaxed text-[#6f8fa8]">
                  SURFACE is your 0m start position, not a scoring tier. Rarity assignments are
                  fixed per canonical answer (not live player-frequency percentages).
                </p>
              </div>

              {providerStatus && (
                <div className="space-y-1 border-2 border-[#1d394f] bg-[#040d18] p-3 font-mono-ui text-[10px] text-[#8ea8bd]">
                  <div className="flex items-center justify-between">
                    <span className="font-pixel text-[9px] text-[#7ee8fa]">AI FALLBACK</span>
                    <span className={providerStatus.judgeConfigured ? "text-[#52e3a8]" : "text-[#ffd166]"}>
                      {providerStatus.judgeConfigured ? "READY" : "OFFLINE"}
                    </span>
                  </div>
                  <p>Curated answer sets score instantly; AI verifies valid unlisted picks.</p>
                  <p className="text-[#66839b]">
                    Cached rulings: {providerStatus.cacheSize} · Saved fallback answers:{" "}
                    {providerStatus.verifiedFallbackCount}
                  </p>
                </div>
              )}

              <Link
                href="/"
                onClick={onClose}
                className="pixel-btn-primary font-pixel block w-full py-3 text-center text-[11px] tracking-wider"
              >
                ← BACK TO SURFACE
              </Link>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2">
                <div className="border-2 border-[#1d394f] bg-[#040d18] p-3 text-center">
                  <div className="font-pixel text-base text-[#4dd4f0]">{stats.totalMatches}</div>
                  <div className="font-mono-ui mt-1 text-[9px] text-[#7e9ab0]">DIVES</div>
                </div>
                <div className="border-2 border-[#1d394f] bg-[#040d18] p-3 text-center">
                  <div className="font-pixel text-sm text-[#ffd166]">
                    {formatDepth(stats.bestDepthMeters)}
                  </div>
                  <div className="font-mono-ui mt-1 text-[9px] text-[#7e9ab0]">MAX DEPTH</div>
                </div>
                <div className="border-2 border-[#1d394f] bg-[#040d18] p-3 text-center">
                  <div className="font-pixel text-base text-[#ffd166]">
                    {stats.oneInAFrillionCount}
                  </div>
                  <div className="font-mono-ui mt-1 text-[9px] text-[#7e9ab0]">1 IN FRIL</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-pixel text-xs tracking-wider text-[#7ee8fa]">
                  BEST DEPTH BY CATEGORY
                </h3>
                {CATEGORIES.map((category) => {
                  const best = stats.bestByCategory[category.id];
                  return (
                    <div
                      key={category.id}
                      className="flex items-center justify-between border border-[#1d394f] bg-[#040d18] px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <CategoryPixelIcon categoryId={category.id} className="h-5 w-5" />
                        <span className="text-sm font-semibold text-[#ecf7fb]">{category.title}</span>
                      </div>
                      <span
                        className="font-pixel text-[11px]"
                        style={{ color: best !== undefined ? category.accentColor : "#4a657b" }}
                      >
                        {best !== undefined ? formatDepth(best * 10) : "—"}
                      </span>
                    </div>
                  );
                })}
              </div>

              {stats.history.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-pixel text-xs tracking-wider text-[#ff5272]">
                    RECENT DIVES
                  </h3>
                  {stats.history.slice(0, 8).map((entry) => {
                    const cat = getCategoryById(entry.categoryId);
                    return (
                      <div key={entry.matchId} className="border border-[#1d394f] bg-[#040d18] p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-pixel text-[10px]" style={{ color: cat.accentColor }}>
                            {cat.shortTitle}
                          </span>
                          <span className="font-pixel text-xs text-[#4dd4f0]">
                            {formatDepth(entry.totalDepthMeters)}
                          </span>
                        </div>
                        <div className="mt-1.5 flex gap-1">
                          {entry.tierProfile.map((tid, idx) => {
                            const tier =
                              tid === "miss" || tid === "unjudged" ? null : getRarityTierById(tid);
                            return (
                              <span
                                key={idx}
                                className="h-2.5 flex-1"
                                style={{
                                  backgroundColor: tier
                                    ? tier.color
                                    : tid === "unjudged"
                                      ? "#665522"
                                      : "#3a202c",
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {stats.totalMatches > 0 && (
                <div className="border-t border-[#1b3a54] pt-4">
                  {confirmReset ? (
                    <div className="flex items-center justify-between gap-2 border border-[#ff5272] bg-[#1e1118] px-3 py-2">
                      <span className="font-mono-ui text-[11px] text-[#ffb3c1]">
                        Clear logbook?
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onResetStats();
                            setConfirmReset(false);
                          }}
                          className="font-pixel cursor-pointer bg-[#ff5272] px-2.5 py-1 text-[10px] text-[#040a12]"
                        >
                          YES
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="font-pixel cursor-pointer border border-[#3e5e78] px-2.5 py-1 text-[10px] text-white"
                        >
                          NO
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="font-mono-ui cursor-pointer text-[11px] text-[#6f8da6] underline underline-offset-4 hover:text-[#ff5272]"
                    >
                      Reset dive logbook
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
