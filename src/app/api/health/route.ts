import { NextResponse } from "next/server";
import { CATEGORIES } from "@/data/categories";
import { getQuestionCountByCategory } from "@/lib/ai/question-store";
import { getRuntimeProviderStatus } from "@/lib/ai/runtime-judge";

export async function GET() {
  const poolCounts = Object.fromEntries(
    CATEGORIES.map((category) => [category.id, getQuestionCountByCategory(category.id)]),
  );

  return NextResponse.json({
    status: "ok",
    poolCounts,
    providerStatus: getRuntimeProviderStatus(),
  });
}
