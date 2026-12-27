import type { CategoryId } from "@/lib/types";

type IconProps = {
  className?: string;
};

/**
 * Crisp 16x16 integer-grid pixel-art illustrations for each Frillion category.
 * Original vector-pixel artwork — zero emojis, zero blurry scaling.
 */
export function CategoryPixelIcon({
  categoryId,
  className = "h-10 w-10",
}: {
  categoryId: CategoryId;
  className?: string;
}) {
  switch (categoryId) {
    case "premier-league":
      // Pixel royal crown / trophy cup in cyan + gold
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="4" width="2" height="2" fill="#ffd166" />
          <rect x="7" y="2" width="2" height="2" fill="#ffd166" />
          <rect x="12" y="4" width="2" height="2" fill="#ffd166" />
          <rect x="2" y="6" width="12" height="4" fill="#ffd166" />
          <rect x="3" y="5" width="2" height="1" fill="#ffe69e" />
          <rect x="6" y="4" width="4" height="2" fill="#ffd166" />
          <rect x="7" y="3" width="2" height="2" fill="#fff2c4" />
          <rect x="11" y="5" width="2" height="1" fill="#e0ad38" />
          <rect x="4" y="7" width="2" height="2" fill="#4dd4f0" />
          <rect x="7" y="7" width="2" height="2" fill="#ff5272" />
          <rect x="10" y="7" width="2" height="2" fill="#4dd4f0" />
          <rect x="2" y="10" width="12" height="2" fill="#d9a12b" />
          <rect x="3" y="12" width="10" height="1" fill="#0d2233" />
          <rect x="2" y="10" width="12" height="1" fill="#ffe69e" />
        </svg>
      );

    case "all-time":
      // Pixel world globe + golden laurel plinth
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="6" height="1" fill="#52e3a8" />
          <rect x="3" y="2" width="10" height="2" fill="#35b093" />
          <rect x="2" y="4" width="12" height="5" fill="#1d6e78" />
          <rect x="3" y="9" width="10" height="2" fill="#1d6e78" />
          <rect x="5" y="11" width="6" height="1" fill="#154d58" />
          {/* Continents */}
          <rect x="5" y="2" width="3" height="2" fill="#52e3a8" />
          <rect x="4" y="4" width="4" height="2" fill="#52e3a8" />
          <rect x="5" y="6" width="2" height="2" fill="#52e3a8" />
          <rect x="9" y="3" width="3" height="3" fill="#7ee8c0" />
          <rect x="9" y="6" width="2" height="3" fill="#52e3a8" />
          {/* Gold base */}
          <rect x="7" y="12" width="2" height="2" fill="#ffd166" />
          <rect x="4" y="14" width="8" height="2" fill="#e0ad38" />
          <rect x="5" y="14" width="6" height="1" fill="#ffe69e" />
          {/* Highlight */}
          <rect x="3" y="4" width="1" height="2" fill="#c7f5ff" />
        </svg>
      );

    case "goat-debate":
      // Pixel trio of iconic stars/diamond crest (coral + gold + cyan)
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Center large crown star */}
          <rect x="7" y="1" width="2" height="2" fill="#ffd166" />
          <rect x="6" y="3" width="4" height="2" fill="#ffd166" />
          <rect x="4" y="4" width="8" height="2" fill="#ffe69e" />
          <rect x="5" y="6" width="6" height="2" fill="#ffd166" />
          {/* Left crest node */}
          <rect x="1" y="9" width="4" height="4" fill="#ff5272" />
          <rect x="2" y="10" width="2" height="2" fill="#ff9bb0" />
          {/* Right crest node */}
          <rect x="11" y="9" width="4" height="4" fill="#4dd4f0" />
          <rect x="12" y="10" width="2" height="2" fill="#b4f2ff" />
          {/* Connector bridge */}
          <rect x="5" y="10" width="6" height="2" fill="#ecf7fb" />
          <rect x="7" y="8" width="2" height="6" fill="#ecf7fb" />
          <rect x="6" y="12" width="4" height="3" fill="#ffd166" />
          <rect x="7" y="10" width="2" height="2" fill="#0b1623" />
        </svg>
      );

    case "champions-league":
      // Pixel classic "big ears" European cup + star pixels
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Stars */}
          <rect x="2" y="2" width="1" height="1" fill="#83ecff" />
          <rect x="13" y="2" width="1" height="1" fill="#83ecff" />
          <rect x="7" y="1" width="2" height="1" fill="#ffd166" />
          {/* Big ears handles */}
          <rect x="2" y="4" width="2" height="1" fill="#b7d3e8" />
          <rect x="1" y="5" width="2" height="3" fill="#8fb3cc" />
          <rect x="2" y="8" width="2" height="1" fill="#8fb3cc" />
          <rect x="12" y="4" width="2" height="1" fill="#b7d3e8" />
          <rect x="13" y="5" width="2" height="3" fill="#8fb3cc" />
          <rect x="12" y="8" width="2" height="1" fill="#8fb3cc" />
          {/* Cup body */}
          <rect x="4" y="3" width="8" height="1" fill="#e8f5ff" />
          <rect x="4" y="4" width="8" height="5" fill="#c7ddec" />
          <rect x="5" y="4" width="2" height="4" fill="#f5fbff" />
          <rect x="10" y="4" width="2" height="4" fill="#7c9db8" />
          <rect x="5" y="9" width="6" height="2" fill="#8fb3cc" />
          <rect x="7" y="11" width="2" height="2" fill="#63a4ff" />
          <rect x="4" y="13" width="8" height="2" fill="#2c5b9e" />
          <rect x="5" y="13" width="6" height="1" fill="#63a4ff" />
        </svg>
      );

    case "laliga":
      // Pixel vibrant Spanish sun & pennant stripes
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="2" width="10" height="12" fill="#ff5272" />
          <rect x="3" y="5" width="10" height="6" fill="#ffd166" />
          <rect x="4" y="14" width="8" height="1" fill="#ff8c52" />
          <rect x="6" y="15" width="4" height="1" fill="#d94f3d" />
          {/* Stylized ball inside shield */}
          <rect x="6" y="6" width="4" height="4" fill="#fff6de" />
          <rect x="7" y="7" width="2" height="2" fill="#0b1623" />
          <rect x="5" y="7" width="1" height="2" fill="#ff8c52" />
          <rect x="10" y="7" width="1" height="2" fill="#ff8c52" />
          {/* Corner highlights */}
          <rect x="3" y="2" width="10" height="1" fill="#ff8a9e" />
          <rect x="3" y="2" width="1" height="11" fill="#ff8a9e" />
          <rect x="12" y="3" width="1" height="11" fill="#b82c46" />
        </svg>
      );

    case "ligue-1":
      // Pixel classic hexagonal trophy / French football pitch badge
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="1" width="6" height="2" fill="#52e3a8" />
          <rect x="3" y="3" width="10" height="2" fill="#2cc28f" />
          <rect x="1" y="5" width="14" height="6" fill="#178c73" />
          <rect x="3" y="11" width="10" height="2" fill="#0f5e56" />
          <rect x="5" y="13" width="6" height="2" fill="#0a403e" />
          {/* Hex center football */}
          <rect x="6" y="5" width="4" height="1" fill="#ecf7fb" />
          <rect x="5" y="6" width="6" height="4" fill="#ecf7fb" />
          <rect x="6" y="10" width="4" height="1" fill="#b8d9e8" />
          <rect x="7" y="7" width="2" height="2" fill="#0b1623" />
          <rect x="5" y="6" width="1" height="1" fill="#0b1623" />
          <rect x="10" y="6" width="1" height="1" fill="#0b1623" />
          <rect x="5" y="9" width="1" height="1" fill="#0b1623" />
          <rect x="10" y="9" width="1" height="1" fill="#0b1623" />
          {/* Edge gleam */}
          <rect x="5" y="1" width="3" height="1" fill="#a8ffe0" />
        </svg>
      );

    case "obscure":
      // Pixel vintage compass / archive key / leather football deep cut
      return (
        <svg viewBox="0 0 16 16" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
          {/* Outer vintage compass ring */}
          <rect x="5" y="1" width="6" height="1" fill="#c59bff" />
          <rect x="3" y="2" width="10" height="1" fill="#9a6ce0" />
          <rect x="2" y="3" width="12" height="10" fill="#1b1433" />
          <rect x="2" y="3" width="1" height="10" fill="#c59bff" />
          <rect x="13" y="3" width="1" height="10" fill="#774cb8" />
          <rect x="3" y="13" width="10" height="1" fill="#774cb8" />
          <rect x="5" y="14" width="6" height="1" fill="#54338a" />
          {/* Compass needle */}
          <rect x="7" y="3" width="2" height="4" fill="#ff5272" />
          <rect x="7" y="9" width="2" height="4" fill="#83ecff" />
          <rect x="4" y="7" width="3" height="2" fill="#c59bff" />
          <rect x="9" y="7" width="3" height="2" fill="#c59bff" />
          <rect x="7" y="7" width="2" height="2" fill="#ffd166" />
          <rect x="8" y="4" width="1" height="2" fill="#ffa1b3" />
        </svg>
      );
  }
}

export function MenuPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="2" width="10" height="2" fill="currentColor" />
      <rect x="1" y="5" width="10" height="2" fill="currentColor" />
      <rect x="1" y="8" width="10" height="2" fill="currentColor" />
    </svg>
  );
}

export function SoundPixelIcon({ muted, className = "h-4 w-4" }: { muted: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="4" width="2" height="4" fill="currentColor" />
      <rect x="3" y="3" width="1" height="6" fill="currentColor" />
      <rect x="4" y="2" width="1" height="8" fill="currentColor" />
      <rect x="5" y="1" width="1" height="10" fill="currentColor" />
      {muted ? (
        <>
          <rect x="7" y="4" width="1" height="1" fill="#ff5272" />
          <rect x="8" y="5" width="1" height="1" fill="#ff5272" />
          <rect x="9" y="6" width="1" height="1" fill="#ff5272" />
          <rect x="10" y="7" width="1" height="1" fill="#ff5272" />
          <rect x="10" y="4" width="1" height="1" fill="#ff5272" />
          <rect x="9" y="5" width="1" height="1" fill="#ff5272" />
          <rect x="8" y="6" width="1" height="1" fill="#ff5272" />
          <rect x="7" y="7" width="1" height="1" fill="#ff5272" />
        </>
      ) : (
        <>
          <rect x="8" y="4" width="1" height="4" fill="#4dd4f0" />
          <rect x="10" y="2" width="1" height="8" fill="#4dd4f0" />
        </>
      )}
    </svg>
  );
}

export function TrophyPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="1" width="8" height="4" fill="currentColor" />
      <rect x="1" y="2" width="1" height="2" fill="currentColor" />
      <rect x="10" y="2" width="1" height="2" fill="currentColor" />
      <rect x="3" y="5" width="6" height="2" fill="currentColor" />
      <rect x="5" y="7" width="2" height="2" fill="currentColor" />
      <rect x="3" y="9" width="6" height="2" fill="currentColor" />
    </svg>
  );
}

export function CheckPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="6" width="2" height="2" fill="currentColor" />
      <rect x="3" y="8" width="2" height="2" fill="currentColor" />
      <rect x="5" y="6" width="2" height="2" fill="currentColor" />
      <rect x="7" y="4" width="2" height="2" fill="currentColor" />
      <rect x="9" y="2" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function CrossPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="2" height="2" fill="currentColor" />
      <rect x="4" y="4" width="4" height="4" fill="currentColor" />
      <rect x="8" y="2" width="2" height="2" fill="currentColor" />
      <rect x="2" y="8" width="2" height="2" fill="currentColor" />
      <rect x="8" y="8" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function ClockPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="1" width="6" height="1" fill="currentColor" />
      <rect x="1" y="3" width="1" height="6" fill="currentColor" />
      <rect x="10" y="3" width="1" height="6" fill="currentColor" />
      <rect x="3" y="10" width="6" height="1" fill="currentColor" />
      <rect x="2" y="2" width="1" height="1" fill="currentColor" />
      <rect x="9" y="2" width="1" height="1" fill="currentColor" />
      <rect x="2" y="9" width="1" height="1" fill="currentColor" />
      <rect x="9" y="9" width="1" height="1" fill="currentColor" />
      <rect x="5" y="3" width="2" height="4" fill="currentColor" />
      <rect x="7" y="5" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function DownloadPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="2" height="6" fill="currentColor" />
      <rect x="3" y="5" width="2" height="2" fill="currentColor" />
      <rect x="7" y="5" width="2" height="2" fill="currentColor" />
      <rect x="4" y="7" width="4" height="1" fill="currentColor" />
      <rect x="1" y="9" width="10" height="2" fill="currentColor" />
    </svg>
  );
}

export function CopyPixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="1" width="6" height="1" fill="currentColor" />
      <rect x="1" y="2" width="1" height="6" fill="currentColor" />
      <rect x="4" y="4" width="7" height="7" fill="currentColor" opacity="0.25" />
      <rect x="4" y="4" width="7" height="1" fill="currentColor" />
      <rect x="4" y="10" width="7" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="7" fill="currentColor" />
      <rect x="10" y="4" width="1" height="7" fill="currentColor" />
    </svg>
  );
}

export function ClosePixelIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="2" height="2" fill="currentColor" />
      <rect x="8" y="2" width="2" height="2" fill="currentColor" />
      <rect x="4" y="4" width="4" height="4" fill="currentColor" />
      <rect x="2" y="8" width="2" height="2" fill="currentColor" />
      <rect x="8" y="8" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function BallPixelEmblem({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" className={`${className} pixelated`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="4" y="0" width="4" height="1" fill="#0b1623" />
      <rect x="2" y="1" width="8" height="1" fill="#0b1623" />
      <rect x="1" y="2" width="10" height="8" fill="#0b1623" />
      <rect x="0" y="4" width="12" height="4" fill="#0b1623" />
      <rect x="2" y="10" width="8" height="1" fill="#0b1623" />
      <rect x="4" y="11" width="4" height="1" fill="#0b1623" />
      {/* White leather panels */}
      <rect x="4" y="1" width="4" height="10" fill="#eef9fc" />
      <rect x="2" y="2" width="8" height="8" fill="#eef9fc" />
      <rect x="1" y="4" width="10" height="4" fill="#eef9fc" />
      {/* Subtle shading bottom right */}
      <rect x="8" y="7" width="2" height="2" fill="#b4dce8" />
      <rect x="4" y="10" width="4" height="1" fill="#b4dce8" />
      {/* Classic pentagon markings */}
      <rect x="5" y="4" width="2" height="3" fill="#0f2336" />
      <rect x="4" y="5" width="4" height="1" fill="#0f2336" />
      <rect x="2" y="2" width="2" height="1" fill="#ff5272" />
      <rect x="9" y="2" width="1" height="2" fill="#4dd4f0" />
      <rect x="1" y="7" width="2" height="1" fill="#4dd4f0" />
    </svg>
  );
}
