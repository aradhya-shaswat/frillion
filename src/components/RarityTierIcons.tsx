import type { RarityTierId } from "@/lib/types";

/**
 * Original 16x16 integer-grid pixel-art icons for the six Frillion Deep Dive tiers.
 */
export function RarityTierIcon({
  tierId,
  className = "h-8 w-8",
}: {
  tierId: RarityTierId;
  className?: string;
}) {
  switch (tierId) {
    case "plankton":
      // Tiny surface blip football + bubbles
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`${className} pixelated`} aria-hidden="true">
          <rect x="6" y="6" width="4" height="4" fill="#7fc8d9" />
          <rect x="7" y="7" width="2" height="2" fill="#e9fbff" />
          <rect x="3" y="4" width="2" height="2" fill="#7fc8d9" opacity="0.7" />
          <rect x="11" y="3" width="2" height="2" fill="#b4eef7" opacity="0.6" />
          <rect x="10" y="10" width="2" height="2" fill="#7fc8d9" opacity="0.8" />
          <rect x="4" y="11" width="1" height="1" fill="#b4eef7" />
        </svg>
      );

    case "too-clever":
      // Pixel clever glasses / tactical board grin
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`${className} pixelated`} aria-hidden="true">
          <rect x="1" y="5" width="6" height="5" fill="#a594ff" />
          <rect x="9" y="5" width="6" height="5" fill="#a594ff" />
          <rect x="7" y="6" width="2" height="2" fill="#a594ff" />
          <rect x="2" y="6" width="4" height="3" fill="#0b1623" />
          <rect x="10" y="6" width="4" height="3" fill="#0b1623" />
          <rect x="3" y="6" width="2" height="1" fill="#e4ddff" />
          <rect x="11" y="6" width="2" height="1" fill="#e4ddff" />
          <rect x="4" y="11" width="8" height="2" fill="#7c67e0" />
          <rect x="6" y="12" width="4" height="1" fill="#d9d1ff" />
        </svg>
      );

    case "schooler":
      // Trio of synchronized mini footballs / squad whistle
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`${className} pixelated`} aria-hidden="true">
          <rect x="2" y="3" width="4" height="4" fill="#4dd4f0" />
          <rect x="3" y="4" width="2" height="2" fill="#eefaff" />
          <rect x="10" y="3" width="4" height="4" fill="#4dd4f0" />
          <rect x="11" y="4" width="2" height="2" fill="#eefaff" />
          <rect x="6" y="8" width="4" height="4" fill="#83ecff" />
          <rect x="7" y="9" width="2" height="2" fill="#0b1623" />
          <rect x="3" y="12" width="10" height="2" fill="#2ba4bf" />
        </svg>
      );

    case "rare":
      // Shining emerald relic diamond
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`${className} pixelated`} aria-hidden="true">
          <rect x="6" y="1" width="4" height="2" fill="#a8ffe0" />
          <rect x="4" y="3" width="8" height="3" fill="#52e3a8" />
          <rect x="2" y="6" width="12" height="4" fill="#26b57e" />
          <rect x="4" y="10" width="8" height="3" fill="#18875e" />
          <rect x="6" y="13" width="4" height="2" fill="#105c43" />
          <rect x="5" y="4" width="3" height="2" fill="#e6fff5" />
          <rect x="4" y="6" width="2" height="3" fill="#8affd1" />
        </svg>
      );

    case "deep-cut":
      // Vintage laced coral abyssal football + sonar rings
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`${className} pixelated`} aria-hidden="true">
          <rect x="5" y="1" width="6" height="1" fill="#ff5272" />
          <rect x="3" y="2" width="10" height="1" fill="#ff5272" />
          <rect x="2" y="4" width="12" height="8" fill="#d63355" />
          <rect x="3" y="13" width="10" height="1" fill="#ff5272" />
          <rect x="5" y="14" width="6" height="1" fill="#ff5272" />
          <rect x="4" y="4" width="8" height="8" fill="#ff5272" />
          {/* Laces */}
          <rect x="7" y="4" width="2" height="8" fill="#ffe0e7" />
          <rect x="5" y="6" width="6" height="1" fill="#ffe0e7" />
          <rect x="5" y="9" width="6" height="1" fill="#ffe0e7" />
          <rect x="3" y="5" width="1" height="2" fill="#ffb3c2" />
        </svg>
      );

    case "one-in-a-frillion":
      // Glowing golden crown-jewel trophy
      return (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`${className} pixelated`} aria-hidden="true">
          <rect x="2" y="1" width="1" height="1" fill="#fff6cc" />
          <rect x="13" y="1" width="1" height="1" fill="#fff6cc" />
          <rect x="7" y="0" width="2" height="2" fill="#fff6cc" />
          <rect x="3" y="3" width="10" height="6" fill="#ffd166" />
          <rect x="1" y="4" width="2" height="3" fill="#e0ad38" />
          <rect x="13" y="4" width="2" height="3" fill="#e0ad38" />
          <rect x="4" y="3" width="2" height="5" fill="#fff2c2" />
          <rect x="7" y="5" width="2" height="2" fill="#ff5272" />
          <rect x="5" y="9" width="6" height="2" fill="#e0ad38" />
          <rect x="7" y="11" width="2" height="2" fill="#ffd166" />
          <rect x="4" y="13" width="8" height="2" fill="#ffd166" />
          <rect x="5" y="13" width="6" height="1" fill="#fff2c2" />
        </svg>
      );
  }
}

/**
 * Original Frillion pixel-art deep-sea football diver mascot.
 * Striped football kit over diving suit, cyan brass visor helmet, coral plume,
 * football-boot flippers, and rising bubbles.
 */
export function DiverMascot({
  className = "h-12 w-auto",
  celebrating = false,
  accentColor = "#4dd4f0",
}: {
  className?: string;
  celebrating?: boolean;
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 22 28"
      shapeRendering="crispEdges"
      className={`${className} pixelated`}
      aria-hidden="true"
    >
      {/* Rising air bubbles */}
      <rect x="17" y="2" width="2" height="2" fill="#b4f2ff" opacity="0.85" />
      <rect x="19" y="6" width="1" height="1" fill="#ffffff" opacity="0.7" />
      <rect x="15" y="5" width="1" height="1" fill="#83ecff" opacity="0.8" />
      {/* Coral helmet plume / crest */}
      <rect x="9" y="2" width="4" height="2" fill="#ff5272" />
      <rect x="10" y="1" width="3" height="1" fill="#ff8ba1" />
      {/* Brass-cyan diving helmet */}
      <rect x="6" y="4" width="10" height="8" fill="#17384d" />
      <rect x="7" y="3" width="8" height="1" fill={accentColor} />
      <rect x="5" y="5" width="1" height="6" fill="#2e6782" />
      <rect x="16" y="5" width="1" height="6" fill="#2e6782" />
      {/* Glowing glass visor */}
      <rect x="8" y="6" width="7" height="4" fill="#83ecff" />
      <rect x="9" y="6" width="2" height="2" fill="#ffffff" />
      {/* Striped football jersey over dive suit */}
      <rect x="6" y="12" width="10" height="7" fill="#0d2233" />
      <rect x="6" y="12" width="2" height="7" fill="#4dd4f0" />
      <rect x="10" y="12" width="2" height="7" fill="#ff5272" />
      <rect x="14" y="12" width="2" height="7" fill="#4dd4f0" />
      {/* Arms (raised on celebration / carrying mini ball) */}
      <rect x="3" y={celebrating ? "10" : "13"} width="3" height="4" fill="#ffd166" />
      <rect x="16" y={celebrating ? "10" : "13"} width="3" height="4" fill="#ffd166" />
      {/* Mini glowing retro ball */}
      <rect x="18" y={celebrating ? "6" : "15"} width="4" height="4" fill="#ff5272" />
      <rect x="19" y={celebrating ? "7" : "16"} width="2" height="2" fill="#ffffff" />
      {/* Belt */}
      <rect x="6" y="19" width="10" height="2" fill="#ffd166" />
      <rect x="10" y="19" width="2" height="2" fill="#0d2233" />
      {/* Legs + boot flippers */}
      <rect x="6" y="21" width="4" height="3" fill="#17384d" />
      <rect x="12" y="21" width="4" height="3" fill="#17384d" />
      <rect x="4" y="24" width="6" height="2" fill="#ff5272" />
      <rect x="12" y="24" width="6" height="2" fill="#4dd4f0" />
    </svg>
  );
}
