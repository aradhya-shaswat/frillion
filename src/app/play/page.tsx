import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isValidCategoryId } from "@/data/categories";
import { GameClient } from "@/components/GameClient";
import type { CategoryId } from "@/lib/types";

type PlayPageProps = {
  searchParams: Promise<{ category?: string }>;
};

async function PlayContent({ searchParams }: PlayPageProps) {
  const params = await searchParams;
  const rawCategory = params.category ?? "premier-league";
  if (!isValidCategoryId(rawCategory)) {
    redirect("/");
  }
  const categoryId: CategoryId = rawCategory;
  return <GameClient categoryId={categoryId} />;
}

export default function PlayPage(props: PlayPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#040a13] font-pixel text-xs tracking-[0.2em] text-[#7ee8fa]">
          LOADING PITCH...
        </div>
      }
    >
      <PlayContent {...props} />
    </Suspense>
  );
}
