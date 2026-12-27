/**
 * Owner-only CLI for generating fresh open-ended Frillion question batches via Hack Club AI.
 *
 * Usage:
 *   bun run generate:questions -- --category premier-league --count 7
 *   bun run generate:questions -- --all --count 7
 *
 * Requires HACKCLUB_AI_API_KEY in .env.local or your shell environment.
 */
import { CATEGORIES, isValidCategoryId } from "../src/data/categories";
import { generateQuestionBatch } from "../src/lib/ai/question-generator";

function parseArgs(argv: string[]) {
  let category: string | null = null;
  let all = false;
  let count = 7;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--all") {
      all = true;
    } else if (arg === "--category" && argv[i + 1]) {
      category = argv[i + 1];
      i += 1;
    } else if (arg === "--count" && argv[i + 1]) {
      const parsed = Number.parseInt(argv[i + 1], 10);
      if (Number.isFinite(parsed) && parsed > 0 && parsed <= 14) {
        count = parsed;
      }
      i += 1;
    }
  }

  return { category, all, count };
}

async function main() {
  const { category, all, count } = parseArgs(process.argv.slice(2));

  const targets = all
    ? CATEGORIES.map((c) => c.id)
    : category && isValidCategoryId(category)
      ? [category]
      : null;

  if (!targets) {
    console.error(
      "Usage: bun run generate:questions -- --category <id> [--count 7] OR --all [--count 7]",
    );
    console.error(`Valid categories: ${CATEGORIES.map((c) => c.id).join(", ")}`);
    process.exit(1);
  }

  for (const catId of targets) {
    console.log(`\n[Frillion] Generating ${count} prompts for "${catId}" via Hack Club AI...`);
    const result = await generateQuestionBatch({
      category: catId,
      count,
      persist: true,
    });

    if (result.fallbackUsed) {
      console.warn(`  ! Fallback active: ${result.errorMessage ?? "unknown error"}`);
      console.warn(`  Pool size remains ${result.poolSizeAfter}`);
    } else {
      console.log(
        `  + Added ${result.addedCount}/${result.requested} prompts (${result.skippedDuplicates} duplicates skipped). Pool size: ${result.poolSizeAfter}. Persisted: ${result.persistedToDisk}`,
      );
    }
  }
}

void main();
