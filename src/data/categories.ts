import type { CategoryDefinition, CategoryId } from "@/lib/types";

export const CATEGORIES: readonly CategoryDefinition[] = [
  {
    id: "premier-league",
    title: "Premier League",
    shortTitle: "EPL",
    description: "Transfers, Golden Boots, Invincibles, title winners and 1992–93 originals.",
    tagline: "English top-flight memory test",
    accentColor: "#4dd4f0",
    accentSoft: "rgba(77, 212, 240, 0.16)",
  },
  {
    id: "all-time",
    title: "All-Time Football",
    shortTitle: "ALL-TIME",
    description: "Ballon d'Or greats, World Cup finals, Euros, AFCON and global icons.",
    tagline: "Across eras & continents",
    accentColor: "#ffd166",
    accentSoft: "rgba(255, 209, 102, 0.16)",
  },
  {
    id: "goat-debate",
    title: "GOAT Debate",
    shortTitle: "GOAT",
    description: "Factual links around Messi, Ronaldo and Neymar—shared squads, rivals and history.",
    tagline: "CR7 · Messi · Neymar trivia",
    accentColor: "#ff5c7c",
    accentSoft: "rgba(255, 92, 124, 0.16)",
  },
  {
    id: "champions-league",
    title: "Champions League",
    shortTitle: "UCL",
    description: "European Cup roots, finalists, treble clubs, venues, bosses and goal kings.",
    tagline: "Floodlit European nights",
    accentColor: "#63a4ff",
    accentSoft: "rgba(99, 164, 255, 0.16)",
  },
  {
    id: "laliga",
    title: "LaLiga",
    shortTitle: "LALIGA",
    description: "Clásico crossovers, Pichichi winners, Zamora keepers and Spanish champions.",
    tagline: "Spanish league lore",
    accentColor: "#ff8c52",
    accentSoft: "rgba(255, 140, 82, 0.16)",
  },
  {
    id: "ligue-1",
    title: "Ligue 1",
    shortTitle: "LIGUE 1",
    description: "Pre-QSI champions, Classique switches, Monaco 2017, Lille 2021 and UNFP stars.",
    tagline: "Hexagone football culture",
    accentColor: "#52e3a8",
    accentSoft: "rgba(82, 227, 168, 0.16)",
  },
  {
    id: "obscure",
    title: "Obscure Football",
    shortTitle: "OBSCURE",
    description: "Cult trophies, one-off World Cup nations, Cup Winners' Cup and unexpected history.",
    tagline: "Deep cuts for proper fans",
    accentColor: "#c59bff",
    accentSoft: "rgba(197, 155, 255, 0.16)",
  },
] as const;

export const CATEGORY_MAP = new Map<CategoryId, CategoryDefinition>(
  CATEGORIES.map((category) => [category.id, category]),
);

export function isValidCategoryId(value: string): value is CategoryId {
  return CATEGORY_MAP.has(value as CategoryId);
}

export function getCategoryById(id: CategoryId): CategoryDefinition {
  const category = CATEGORY_MAP.get(id);
  if (!category) {
    throw new Error(`Unknown category id: ${id}`);
  }
  return category;
}
