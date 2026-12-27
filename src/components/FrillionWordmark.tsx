/**
 * Original pixel-matrix wordmark for "FRILLION".
 * Draws crisp integer-grid pixel glyphs with the signature white fill +
 * cyan/coral chromatic offset echo inspired by the reference visual language.
 */

const GLYPHS: Record<string, string[]> = {
  F: [
    "11111",
    "10000",
    "10000",
    "11110",
    "10000",
    "10000",
    "10000",
  ],
  R: [
    "11110",
    "10001",
    "10001",
    "11110",
    "10100",
    "10010",
    "10001",
  ],
  I: [
    "111",
    "010",
    "010",
    "010",
    "010",
    "010",
    "111",
  ],
  L: [
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "11111",
  ],
  O: [
    "01110",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  N: [
    "10001",
    "11001",
    "10101",
    "10011",
    "10001",
    "10001",
    "10001",
  ],
};

// We render each glyph as thick crisp pixel blocks with an inner cutout line feel
type PixelPoint = { x: number; y: number };

function buildWordmarkPixels(word: string): { pixels: PixelPoint[]; width: number; height: number } {
  const scale = 2; // Double-thick bitmap pixels for bold arcade presence
  const gap = 2;
  let cursorX = 0;
  const pixels: PixelPoint[] = [];

  for (const ch of word) {
    const matrix = GLYPHS[ch];
    if (!matrix) continue;
    const rows = matrix.length;
    const cols = matrix[0].length;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (matrix[r][c] === "1") {
          for (let dy = 0; dy < scale; dy++) {
            for (let dx = 0; dx < scale; dx++) {
              pixels.push({ x: cursorX + c * scale + dx, y: r * scale + dy });
            }
          }
        }
      }
    }

    cursorX += cols * scale + gap;
  }

  return { pixels, width: cursorX - gap, height: 7 * scale };
}

const WORDMARK_DATA = buildWordmarkPixels("FRILLION");

export function FrillionWordmark({
  size = "hero",
  className = "",
}: {
  size?: "hero" | "compact";
  className?: string;
}) {
  const { pixels, width, height } = WORDMARK_DATA;
  const pad = 2;
  const viewWidth = width + pad * 2;
  const viewHeight = height + pad * 2;

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      role="img"
      aria-label="Frillion"
    >
      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        shapeRendering="crispEdges"
        className={
          size === "hero"
            ? "pixelated h-14 w-auto sm:h-20 md:h-[92px]"
            : "pixelated h-6 w-auto sm:h-7"
        }
      >
        {/* Coral-pink offset shadow (bottom-right) */}
        <g transform={`translate(${pad + 1}, ${pad + 1})`}>
          {pixels.map((p, i) => (
            <rect key={`p-${i}`} x={p.x} y={p.y} width={1} height={1} fill="#ff5272" />
          ))}
        </g>

        {/* Cyan offset shadow (top-left) */}
        <g transform={`translate(${pad - 1}, ${pad - 1})`}>
          {pixels.map((p, i) => (
            <rect key={`c-${i}`} x={p.x} y={p.y} width={1} height={1} fill="#4dd4f0" />
          ))}
        </g>

        {/* Crisp white primary glyph fill */}
        <g transform={`translate(${pad}, ${pad})`}>
          {pixels.map((p, i) => (
            <rect key={`w-${i}`} x={p.x} y={p.y} width={1} height={1} fill="#f4fbff" />
          ))}
        </g>
      </svg>
    </div>
  );
}
