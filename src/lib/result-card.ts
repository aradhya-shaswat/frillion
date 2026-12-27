import { getCategoryById } from "@/data/categories";
import { formatDepth, getDepthZone, getDiveRank, getRarityTierById } from "./rarity";
import type { MatchSummary } from "./types";

const WORDMARK_GLYPHS: Record<string, string[]> = {
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  I: ["111", "010", "010", "010", "010", "010", "111"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
};

function drawPixelWordmark(
  ctx: CanvasRenderingContext2D,
  word: string,
  startX: number,
  startY: number,
  px: number,
) {
  const gap = px;
  let cursorX = 0;
  const points: { x: number; y: number }[] = [];

  for (const ch of word) {
    const matrix = WORDMARK_GLYPHS[ch];
    if (!matrix) continue;
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix[0].length; c++) {
        if (matrix[r][c] === "1") points.push({ x: cursorX + c * px, y: r * px });
      }
    }
    cursorX += matrix[0].length * px + gap;
  }

  const drawLayer = (dx: number, dy: number, color: string) => {
    ctx.fillStyle = color;
    for (const pt of points) {
      ctx.fillRect(Math.round(startX + pt.x + dx), Math.round(startY + pt.y + dy), px, px);
    }
  };

  drawLayer(Math.round(px * 0.55), Math.round(px * 0.55), "#ff5272");
  drawLayer(-Math.round(px * 0.55), -Math.round(px * 0.55), "#4dd4f0");
  drawLayer(0, 0, "#f4fbff");
}

function drawNotchedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = stroke;
  ctx.fillRect(x, y - 4, w, 4);
  ctx.fillRect(x, y + h, w, 4);
  ctx.fillRect(x - 4, y, 4, h);
  ctx.fillRect(x + w, y, 4, h);
  ctx.fillRect(x, y, 4, 4);
  ctx.fillRect(x + w - 4, y, 4, 4);
  ctx.fillRect(x, y + h - 4, 4, 4);
  ctx.fillRect(x + w - 4, y + h - 4, 4, 4);
}

/**
 * Renders Frillion: The Deep Dive shareable 1200x675 pixel-art PNG card.
 * Echoes the sky-surface-abyss dive aesthetic with all 6 exact rarity tier names.
 */
export function renderResultCardCanvas(canvas: HTMLCanvasElement, summary: MatchSummary): void {
  const width = 1200;
  const height = 675;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.imageSmoothingEnabled = false;
  const category = getCategoryById(summary.categoryId);
  const rank = getDiveRank(summary.totalScore);
  const zone = getDepthZone(summary.totalDepthMeters);
  const horizonY = 192;

  // Sunlit icy sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, "#cbe4ee");
  skyGrad.addColorStop(0.55, "#e6f4f7");
  skyGrad.addColorStop(1, "#f7fcfd");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Pixel clouds
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(830, 48, 170, 20);
  ctx.fillRect(865, 28, 100, 20);
  ctx.fillRect(1040, 88, 110, 14);

  // Original floating goalpost dive-rig on horizon
  ctx.fillStyle = "#0d2030";
  ctx.fillRect(880, 174, 160, 18);
  ctx.fillRect(910, 124, 8, 50);
  ctx.fillRect(1002, 124, 8, 50);
  ctx.fillRect(910, 118, 98, 8);
  ctx.fillRect(956, 82, 6, 36);
  ctx.fillStyle = "#ff5272";
  ctx.fillRect(962, 84, 30, 20);
  ctx.fillRect(992, 88, 14, 12);

  // Deep ocean archive gradient
  const seaGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  seaGrad.addColorStop(0, "#1f727d");
  seaGrad.addColorStop(0.24, "#0d3a4f");
  seaGrad.addColorStop(0.62, "#061d2f");
  seaGrad.addColorStop(1, "#020810");
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  ctx.fillStyle = "#3ea6ad";
  ctx.fillRect(0, horizonY, width, 4);

  // Scanlines
  ctx.fillStyle = "rgba(3, 10, 19, 0.08)";
  for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 2);

  // Outer pixel frame
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#4dd4f0";
  ctx.strokeRect(18, 18, width - 36, height - 36);

  // Wordmark + subtitle
  drawPixelWordmark(ctx, "FRILLION", 62, 46, 9);
  ctx.fillStyle = "#146075";
  ctx.font = '700 18px "IBM Plex Mono", monospace';
  ctx.fillText("THE DEEP DIVE  ·  7 PROMPTS  ·  MAX 7,000m", 64, 146);

  // Category pill
  drawNotchedRect(ctx, 62, 168, 360, 46, "#071220", category.accentColor);
  ctx.fillStyle = category.accentColor;
  ctx.font = '700 19px "Silkscreen", monospace';
  ctx.fillText(category.title.toUpperCase(), 84, 199);

  // Left: Final Depth & Score Panel
  drawNotchedRect(ctx, 62, 242, 430, 300, "#071220", zone.color);
  ctx.fillStyle = "#7fc8d9";
  ctx.font = '700 14px "Silkscreen", monospace';
  ctx.fillText("FINAL DEPTH", 92, 286);

  ctx.fillStyle = "#4dd4f0";
  ctx.font = '700 66px "Silkscreen", monospace';
  ctx.fillText(formatDepth(summary.totalDepthMeters), 88, 366);

  ctx.fillStyle = "#ff5272";
  ctx.font = '700 28px "Silkscreen", monospace';
  ctx.fillText(`${summary.totalScore} / ${summary.maxPossibleScore} PTS`, 92, 420);

  ctx.fillStyle = rank.color;
  ctx.font = '700 18px "Silkscreen", monospace';
  ctx.fillText(rank.title, 92, 470);

  ctx.fillStyle = "#9ec0d4";
  ctx.font = '600 15px "IBM Plex Mono", monospace';
  ctx.fillText(
    `${summary.acceptedCount}/7 ANSWERED  ·  ${zone.label}`,
    92,
    512,
  );

  // Right: All 7 Descent Contributions with exact tier names!
  drawNotchedRect(ctx, 524, 242, 614, 300, "#071220", "#274c66");
  ctx.fillStyle = "#ff6b86";
  ctx.font = '700 14px "Silkscreen", monospace';
  ctx.fillText("DESCENT LOG (Q01 – Q07)", 554, 284);

  summary.outcomes.forEach((item, idx) => {
    const ry = 314 + idx * 31;
    const tier = getRarityTierById(item.rarityTierId);
    const col = item.status === "accepted" && tier ? tier.color : "#ff5272";

    ctx.fillStyle = "#0e2234";
    ctx.fillRect(554, ry - 16, 554, 24);

    // Proportional depth fill bar
    const fillW = item.depthGained > 0 ? Math.max(12, Math.round((item.depthGained / 1000) * 554)) : 0;
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(554, ry - 16, fillW, 24);
    ctx.globalAlpha = 1;

    // Color pip
    ctx.fillStyle = col;
    ctx.fillRect(554, ry - 16, 6, 24);

    ctx.fillStyle = "#eaf7fc";
    ctx.font = '700 13px "IBM Plex Mono", monospace';
    const tierText = item.status === "accepted" && tier ? tier.shortLabel : item.rarityLabel.toUpperCase();
    ctx.fillText(`Q0${idx + 1}  ${tierText.padEnd(18, " ")}`, 570, ry);

    ctx.fillStyle = col;
    ctx.textAlign = "right";
    ctx.fillText(`+${item.points}  (${item.depthGained}m)`, 1094, ry);
    ctx.textAlign = "left";
  });

  // Bottom Highlight Strip: Best Answer & One in a Frillion badge
  drawNotchedRect(
    ctx,
    62,
    566,
    1076,
    58,
    summary.foundOneInAFrillion ? "#1d180b" : "#0b1a2a",
    summary.foundOneInAFrillion ? "#ffd166" : "#2f526e",
  );
  ctx.fillStyle = summary.foundOneInAFrillion ? "#ffd166" : "#7ee8fa";
  ctx.font = '700 14px "Silkscreen", monospace';
  ctx.fillText(
    summary.foundOneInAFrillion ? "ONE IN A FRILLION FOUND" : "BEST DIVE PICK",
    90,
    601,
  );

  ctx.fillStyle = "#f4fbff";
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  const bestLabel = summary.highestScoringAnswer?.matchedCanonical
    ? `${summary.highestScoringAnswer.matchedCanonical} (+${summary.highestScoringAnswer.points} / ${summary.highestScoringAnswer.depthGained}m)`
    : "No accepted answers this dive.";
  ctx.fillText(bestLabel.slice(0, 50), 392, 601);

  ctx.fillStyle = "#66839b";
  ctx.font = '500 12px "IBM Plex Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText("1 PT = 10M  ·  ESTIMATED RARITY  ·  FRILLION", width - 64, 648);
  ctx.textAlign = "left";
}

export function buildTextShareSummary(summary: MatchSummary): string {
  const category = getCategoryById(summary.categoryId);
  const rank = getDiveRank(summary.totalScore);

  const lines = summary.outcomes.map((item, idx) => {
    const tier = getRarityTierById(item.rarityTierId);
    const label = item.status === "accepted" && tier ? tier.label.toUpperCase() : item.rarityLabel.toUpperCase();
    return `Q0${idx + 1} | ${label} | +${item.points} (${item.depthGained}m)`;
  });

  return [
    `FRILLION: THE DEEP DIVE — ${category.title}`,
    `DEPTH: ${formatDepth(summary.totalDepthMeters)} · ${summary.totalScore}/${summary.maxPossibleScore} PTS · ${rank.title}`,
    ...lines,
    summary.foundOneInAFrillion ? "★ Found a ONE IN A FRILLION answer!" : "",
  ]
    .filter(Boolean)
    .join("\n");
}
