"use client";

import { formatDepth, getDepthZone, getRarityTierById } from "@/lib/rarity";
import { MAX_DEPTH_METERS, type ShotOutcome } from "@/lib/types";

type DepthMeterProps = {
  depthMeters: number;
  score: number;
  outcomes: ShotOutcome[];
};

const MILESTONES = [0, 1000, 2000, 3000, 4000, 5000, 6000, 7000];

const SHORT_ZONE_LABEL: Record<string, string> = {
  SURFACE: "SURFACE",
  "SUNLIT PITCH": "SUNLIT",
  "TWILIGHT ARCHIVE": "TWILIGHT",
  "MIDNIGHT TERRACE": "MIDNIGHT",
  "ABYSSAL VAULT": "ABYSS",
  "FRILLION TRENCH": "TRENCH",
};

/**
 * Compact, non-clipping right-side overall dive gauge (0m → -7,000m).
 * Always derived directly from cumulative score × 10m (or live cameraDepth during plunge).
 */
export function DepthMeter({ depthMeters, score, outcomes }: DepthMeterProps) {
  const clamped = Math.max(0, Math.min(MAX_DEPTH_METERS, depthMeters));
  const ratioPct = (clamped / MAX_DEPTH_METERS) * 100;
  const zone = getDepthZone(clamped);
  const shortZone = SHORT_ZONE_LABEL[zone.label] ?? zone.label;

  // Build cumulative shot markers along the depth track (pure reduce)
  const markers = outcomes.reduce<
    { index: number; depth: number; pct: number; color: string; points: number }[]
  >((acc, item) => {
    const prevDepth = acc.length > 0 ? acc[acc.length - 1].depth : 0;
    const depth = prevDepth + item.depthGained;
    const tier = getRarityTierById(item.rarityTierId);
    acc.push({
      index: item.index,
      depth,
      pct: Math.max(0, Math.min(100, (depth / MAX_DEPTH_METERS) * 100)),
      color: tier?.color ?? "#ff5272",
      points: item.points,
    });
    return acc;
  }, []);

  return (
    <>
      {/* Desktop vertical depth gauge — safely padded inward so zero clipping ever */}
      <aside
        aria-label={`Depth meter: ${formatDepth(Math.round(clamped))} of ${formatDepth(MAX_DEPTH_METERS)}`}
        className="fixed top-20 right-4 bottom-24 z-30 hidden w-[108px] flex-col items-end lg:flex xl:right-7"
      >
        <div className="mb-1.5 w-full rounded-none border border-[#1f455e] bg-[#04101c]/92 px-2 py-1 text-right">
          <div
            className="truncate font-pixel text-[9px] leading-tight tracking-wider"
            style={{ color: zone.color }}
          >
            {shortZone}
          </div>
          <div className="font-mono-ui truncate text-[9px] text-[#9ec0d4]">
            {score}/700
          </div>
        </div>

        <div className="relative flex w-full flex-1 justify-end pr-1.5">
          {/* Milestone labels */}
          <div className="relative mr-2.5 h-full w-10 font-mono-ui text-[9px] text-[#6d92a8]">
            {MILESTONES.map((m) => {
              const pct = (m / MAX_DEPTH_METERS) * 100;
              return (
                <span
                  key={m}
                  className="absolute right-0 -translate-y-1/2 whitespace-nowrap"
                  style={{
                    top: `${pct}%`,
                    color: clamped >= m ? "#e6f8fc" : undefined,
                  }}
                >
                  {m === 0 ? "0m" : `-${m / 1000}k`}
                </span>
              );
            })}
          </div>

          {/* Vertical depth shaft */}
          <div className="relative h-full w-4 shrink-0 border-2 border-[#1f4961] bg-[#04101c]/94">
            {MILESTONES.map((m) => (
              <span
                key={m}
                className="absolute inset-x-0 h-[1px] bg-[#2a5670]"
                style={{ top: `${(m / MAX_DEPTH_METERS) * 100}%` }}
              />
            ))}

            {/* Animated water fill from surface down to current depth */}
            <div
              className="absolute inset-x-0 top-0"
              style={{
                height: `${ratioPct}%`,
                background:
                  "linear-gradient(180deg, #7fc8d9 0%, #4dd4f0 25%, #52e3a8 52%, #ff5272 80%, #ffd166 100%)",
                opacity: 0.85,
              }}
            />

            {/* Shot contribution ticks */}
            {markers.map((marker) => (
              <span
                key={marker.index}
                title={`Q0${marker.index + 1}: +${marker.points} pts (${formatDepth(marker.depth)})`}
                className="absolute -left-1 h-[3px] w-5"
                style={{
                  top: `${marker.pct}%`,
                  transform: "translateY(-50%)",
                  backgroundColor: marker.color,
                }}
              />
            ))}

            {/* Live diver cursor bead */}
            <div
              className="absolute left-1/2"
              style={{
                top: `${ratioPct}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <span
                className="block h-3 w-6 border-2 border-[#040a12]"
                style={{ backgroundColor: zone.color }}
              />
            </div>
          </div>
        </div>

        <div className="mt-1.5 w-full border border-[#1f455e] bg-[#04101c]/92 px-1.5 py-0.5 text-center font-pixel text-[10px] text-[#f4fbff]">
          {formatDepth(Math.round(clamped))}
        </div>
      </aside>

      {/* Mobile compact horizontal depth strip */}
      <div className="relative z-20 mx-auto mt-2 flex w-full max-w-2xl items-center gap-2 px-4 lg:hidden">
        <span className="font-pixel text-[9px] text-[#7fc8d9]">0m</span>
        <div className="relative h-3 flex-1 border-2 border-[#1f4961] bg-[#04101c]">
          <div
            className="h-full"
            style={{
              width: `${ratioPct}%`,
              background:
                "linear-gradient(90deg, #7fc8d9 0%, #4dd4f0 30%, #52e3a8 60%, #ff5272 82%, #ffd166 100%)",
            }}
          />
        </div>
        <span className="font-pixel text-[9px] text-[#ffd166]">-7k</span>
      </div>
    </>
  );
}
