import { CATEGORIES } from "@/data/categories";
import { getAllQuestions, getQuestionCountByCategory } from "@/lib/ai/question-store";
import { getRuntimeProviderStatus } from "@/lib/ai/runtime-judge";
import { HomeClient } from "@/components/HomeClient";
import type { CategorySummary } from "@/lib/types";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const categories: CategorySummary[] = CATEGORIES.map((category) => ({
    ...category,
    questionCount: getQuestionCountByCategory(category.id),
  }));

  return (
    <HomeClient
      categories={categories}
      totalQuestions={getAllQuestions().length}
      providerStatus={getRuntimeProviderStatus()}
    />
  );
}
