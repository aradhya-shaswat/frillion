import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { isValidCategoryId } from "@/data/categories";
import { generateQuestionBatch } from "@/lib/ai/question-generator";

function isOwnerAuthorized(request: Request): boolean {
  const secret = process.env.FRILLION_OWNER_SECRET?.trim() ?? "";
  if (secret.length < 16) return false;

  const authHeader = request.headers.get("authorization") ?? "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const supplied = match?.[1]?.trim() ?? request.headers.get("x-frillion-owner-secret")?.trim() ?? "";
  if (!supplied) return false;

  const a = Buffer.from(supplied, "utf8");
  const b = Buffer.from(secret, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * OWNER-ONLY batch question generation endpoint backed by Hack Club AI.
 * Locked behind FRILLION_OWNER_SECRET so public players can never invoke
 * the private Hack Club AI key as a proxy.
 */
export async function POST(request: Request) {
  if (!isOwnerAuthorized(request)) {
    return NextResponse.json(
      {
        error:
          "Unauthorized. Configure FRILLION_OWNER_SECRET (16+ chars) and pass it as Bearer token.",
      },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = body as { categoryId?: unknown; count?: unknown };
  if (typeof parsed.categoryId !== "string" || !isValidCategoryId(parsed.categoryId)) {
    return NextResponse.json({ error: "Invalid categoryId." }, { status: 400 });
  }

  const rawCount = typeof parsed.count === "number" ? parsed.count : 7;
  const count = Math.min(14, Math.max(1, Math.round(rawCount)));

  const result = await generateQuestionBatch({
    category: parsed.categoryId,
    count,
    persist: true,
  });

  return NextResponse.json(result, {
    status: result.fallbackUsed ? 503 : 200,
  });
}
