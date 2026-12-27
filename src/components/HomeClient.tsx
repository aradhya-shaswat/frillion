"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RARITY_TIERS, formatDepth } from "@/lib/rarity";
import { playSfx } from "@/lib/sound";
import {
  clearPlayerStats,
  updateLastCategory,
  updateSoundPreference,
} from "@/lib/storage";
import { notifyPlayerStatsChanged, usePlayerStats } from "@/lib/use-player-stats";
import type { CategoryId, CategorySummary, RuntimeProviderStatus } from "@/lib/types";
import { DeepDiveScene } from "./DeepDiveScene";
import { FrillionWordmark } from "./FrillionWordmark";
import {
  CategoryPixelIcon,
  MenuPixelIcon,
  SoundPixelIcon,
  TrophyPixelIcon,
} from "./PixelIcons";
import { RarityTierIcon } from "./RarityTierIcons";
import { ScanlineOverlay } from "./ScanlineOverlay";
import { StatsDrawer } from "./StatsDrawer";

type HomeClientProps = {
  categories: CategorySummary[];
  totalQuestions: number;
  providerStatus: RuntimeProviderStatus;
};

export function HomeClient({
  categories,
  totalQuestions,
  providerStatus,
}: HomeClientProps) {
  const router = useRouter();
  const stats = usePlayerStats();
  const [userSelectedId, setUserSelectedId] = useState<CategoryId | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const validLastCategory =
    stats.lastCategoryId && categories.some((cat) => cat.id === stats.lastCategoryId)
      ? stats.lastCategoryId
      : null;

  const selectedId: CategoryId =
    userSelectedId ?? validLastCategory ?? categories[0]?.id ?? "premier-league";

  const selectedCategory =
    categories.find((cat) => cat.id === selectedId) ?? categories[0];

  const handleSelectCategory = (categoryId: CategoryId) => {
    setUserSelectedId(categoryId);
    playSfx("select", stats.soundEnabled);
    updateLastCategory(categoryId);
    notifyPlayerStatsChanged();
  };

  const handleBeginDescent = (categoryId?: CategoryId) => {
    const target = categoryId ?? selectedId;
    playSfx("start", stats.soundEnabled);
    updateLastCategory(target);
    notifyPlayerStatsChanged();
    router.push(`/play?category=${encodeURIComponent(target)}`);
  };

  const handleToggleSound = () => {
    const next = !stats.soundEnabled;
    updateSoundPreference(next);
    notifyPlayerStatsChanged();
    if (next) playSfx("select", true);
  };

  const handleResetStats = () => {
    clearPlayerStats();
    notifyPlayerStatsChanged();
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden lg:h-screen lg:overflow-hidden">
      <DeepDiveScene variant="home" depthMeters={0} />
      <ScanlineOverlay />

      {/* Minimal top utility icons echoing the reference */}
      <header className="relative z-30 flex items-center justify-between px-4 pt-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open dive guide and history"
          className="flex h-10 w-10 cursor-pointer items-center justify-center border-2 border-[#2a4f6e] bg-[#0b1826]/92 text-[#dff2f8] shadow-[2px_2px_0_rgba(3,10,19,0.8)] hover:border-[#4dd4f0] hover:text-white"
        >
          <MenuPixelIcon className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {stats.totalMatches > 0 && (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hidden cursor-pointer items-center gap-1.5 border-2 border-[#5c4a1d] bg-[#0b1826]/92 px-2.5 py-1.5 font-pixel text-[9px] text-[#ffd166] shadow-[2px_2px_0_rgba(3,10,19,0.8)] hover:border-[#ffd166] sm:inline-flex"
            >
              <TrophyPixelIcon className="h-3 w-3" />
              BEST {formatDepth(stats.bestDepthMeters)}
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={stats.soundEnabled ? "Mute sound effects" : "Enable sound effects"}
            aria-pressed={!stats.soundEnabled}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border-2 border-[#2a4f6e] bg-[#0b1826]/92 text-[#dff2f8] shadow-[2px_2px_0_rgba(3,10,19,0.8)] hover:border-[#4dd4f0] hover:text-white"
          >
            <SoundPixelIcon muted={!stats.soundEnabled} className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-between px-4 pt-2 pb-6 sm:px-6 sm:pb-8">
        {/* Sunlit Sky Hero */}
        <section className="flex flex-1 flex-col items-center justify-center pb-8 text-center sm:pb-12">
          <FrillionWordmark size="hero" />

          <p className="font-pixel mt-3 text-xs tracking-[0.26em] text-[#146075] sm:text-sm">
            THE DEEP DIVE
          </p>

          <p className="font-mono-ui mt-2 text-xs font-medium text-[#1c4054] sm:text-sm">
            7 prompts · 3s preview · 25s clock · rarer answers sink deeper · max 7,000m
          </p>
        </section>

        {/* Deep-Water Foreground Launch Controls */}
        <section className="w-full max-w-2xl space-y-3.5">
          {/* Compact 7-category selector */}
          <div className="space-y-2">
            <div
              className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
              role="radiogroup"
              aria-label="Choose football category"
            >
              {categories.map((category) => {
                const isSelected = category.id === selectedId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectCategory(category.id)}
                    onDoubleClick={() => handleBeginDescent(category.id)}
                    className="flex cursor-pointer items-center gap-1.5 border-2 px-2.5 py-2 font-pixel text-[9px] tracking-wider transition-transform duration-100 hover:-translate-y-0.5 sm:px-3 sm:text-[10px]"
                    style={{
                      backgroundColor: isSelected ? "#0e2438" : "rgba(6, 17, 29, 0.92)",
                      borderColor: isSelected ? category.accentColor : "#21425d",
                      color: isSelected ? "#f4fbff" : "#92b3ca",
                      boxShadow: isSelected
                        ? `0 3px 0 0 ${category.accentColor}, 0 0 0 2px #030a13`
                        : "0 2px 0 0 rgba(3,10,19,0.85)",
                    }}
                  >
                    <CategoryPixelIcon categoryId={category.id} className="h-4 w-4 shrink-0" />
                    <span>{category.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-center font-mono-ui text-[11px] text-[#b4d4e6]">
              <span className="font-semibold uppercase" style={{ color: selectedCategory.accentColor }}>
                {selectedCategory.title}
              </span>
              <span className="mx-2 text-[#456780]">·</span>
              <span>{selectedCategory.questionCount} prompts</span>
              {stats.bestByCategory[selectedCategory.id] !== undefined && (
                <>
                  <span className="mx-2 text-[#456780]">·</span>
                  <span className="text-[#ffd166]">
                    BEST {formatDepth((stats.bestByCategory[selectedCategory.id] ?? 0) * 10)}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Primary Iconic CTA */}
          <div className="mx-auto w-full max-w-md space-y-2.5">
            <button
              type="button"
              onClick={() => handleBeginDescent()}
              className="pixel-btn-primary font-pixel flex w-full cursor-pointer items-center justify-center gap-3 py-4 text-sm tracking-[0.22em] sm:py-4.5 sm:text-base"
            >
              <span className="text-[#4dd4f0]" aria-hidden="true">▼</span>
              <span>BEGIN DESCENT</span>
              <span className="text-[#4dd4f0]" aria-hidden="true">▼</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono-ui text-[10px] tracking-wider text-[#8cb1c7]">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="cursor-pointer hover:text-[#7ee8fa]"
              >
                ▸ HOW TO PLAY
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="cursor-pointer hover:text-[#ffd166]"
              >
                ▸ LOGBOOK ({stats.totalMatches})
              </button>
              <span>{totalQuestions} PROMPTS</span>
            </div>
          </div>

          {/* Compact 6-Tier Depth Key so mechanic is unmistakable immediately */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {RARITY_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="inline-flex items-center gap-1.5 border border-[#1d3e57] bg-[#06121f]/90 px-2 py-1 font-mono-ui text-[9px]"
              >
                <RarityTierIcon tierId={tier.id} className="h-3.5 w-3.5" />
                <span className="font-semibold" style={{ color: tier.color }}>
                  {tier.label}
                </span>
                <span className="text-[#7fa0b8]">{tier.depthMeters}m</span>
              </div>
            ))}
          </div>
        </section>
      </main>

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
