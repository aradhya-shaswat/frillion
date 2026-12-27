import { NextResponse } from "next/server";
import { CATEGORIES } from "@/data/categories";
import { getQuestionCountByCategory } from "@/lib/ai/question-store";
import { getRuntimeProviderStatus } from "@/lib/ai/runtime-judge";
import type { CategorySummary } from "@/lib/types";

export async function GET() {
  const categories: CategorySummary[] = CATEGORIES.map((category) => ({
    ...category,
    questionCount: getQuestionCountByCategory(category.id),
  }));

  return NextResponse.json({
    categories,
    providerStatus: getRuntimeProviderStatus(),
  });
}
