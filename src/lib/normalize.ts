/**
 * Normalises a player or club answer for deterministic, exact matching.
 * - Case-insensitive
 * - Accent/diacritic-insensitive (handles Ł/ł, Ø/ø, ß, Đ/đ, etc. too)
 * - Punctuation-insensitive (apostrophes, hyphens, periods, quotes -> space/removed)
 * - Whitespace collapsed and trimmed
 */
const SPECIAL_CHAR_MAP: Record<string, string> = {
  ß: "ss",
  ø: "o",
  Ø: "o",
  ł: "l",
  Ł: "l",
  đ: "d",
  Đ: "d",
  ð: "d",
  Ð: "d",
  þ: "th",
  Þ: "th",
  æ: "ae",
  Æ: "ae",
  œ: "oe",
  Œ: "oe",
  ı: "i",
  İ: "i",
};

export function normalizeAnswer(raw: string): string {
  if (!raw) return "";

  let value = raw.replace(/[ßøØłŁđĐðÐþÞæÆœŒıİ]/g, (ch) => SPECIAL_CHAR_MAP[ch] ?? ch);

  value = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  // Turn hyphens, slashes, commas, periods, and colons into spaces so "Saint-Étienne" == "Saint Etienne"
  // Remove apostrophes/backticks completely so "N'Golo" == "Ngolo" and "Eto'o" == "Etoo"
  value = value
    .replace(/['’‘`]/g, "")
    .replace(/[-–—./,:;!?"()\[\]{}]+/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return value;
}

/**
 * Normalizes a string specifically for alias comparison while also exposing a
 * punctuation-joined apostrophe variant (e.g., "N'Golo" -> "ngolo" and "n golo").
 */
export function buildNormalizedVariants(raw: string): string[] {
  const primary = normalizeAnswer(raw);
  if (!primary) return [];

  const variants = new Set<string>([primary]);

  // Also allow apostrophe treated as space ("N Golo" or "Eto o")
  const apostropheAsSpace = raw
    .replace(/[ßøØłŁđĐðÐþÞæÆœŒıİ]/g, (ch) => SPECIAL_CHAR_MAP[ch] ?? ch)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’‘`\-–—./,:;!?"()\[\]{}]+/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (apostropheAsSpace) {
    variants.add(apostropheAsSpace);
  }

  return Array.from(variants);
}
