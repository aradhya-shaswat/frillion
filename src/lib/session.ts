import crypto from "node:crypto";
import type { MatchPayload } from "./types";

const globalForSession = globalThis as typeof globalThis & {
  __frillionSessionSecret?: string;
  __frillionLockedMap?: Map<string, Set<number>>;
};

const MAX_TRACKED_MATCHES = 2000;

function getSessionSecret(): string {
  if (process.env.FRILLION_SESSION_SECRET && process.env.FRILLION_SESSION_SECRET.length >= 16) {
    return process.env.FRILLION_SESSION_SECRET;
  }
  if (!globalForSession.__frillionSessionSecret) {
    // Ephemeral dev fallback; set FRILLION_SESSION_SECRET in Vercel for cross-instance signing.
    globalForSession.__frillionSessionSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalForSession.__frillionSessionSecret;
}

export const DEADLINE_NETWORK_GRACE_MS = 2000;

function getLockedMap(): Map<string, Set<number>> {
  if (!globalForSession.__frillionLockedMap) {
    globalForSession.__frillionLockedMap = new Map<string, Set<number>>();
  }
  return globalForSession.__frillionLockedMap;
}

export function isPromptLocked(matchId: string, questionIndex: number): boolean {
  return getLockedMap().get(matchId)?.has(questionIndex) ?? false;
}

export function markPromptLocked(matchId: string, questionIndex: number): void {
  const map = getLockedMap();
  let set = map.get(matchId);
  if (!set) {
    if (map.size >= MAX_TRACKED_MATCHES) {
      const oldestKey = map.keys().next().value;
      if (oldestKey) map.delete(oldestKey);
    }
    set = new Set<number>();
    map.set(matchId, set);
  }
  set.add(questionIndex);
}

export function signMatchToken(payload: MatchPayload, secretOverride?: string): string {
  const secret = secretOverride ?? getSessionSecret();
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${signature}`;
}

export function verifyMatchToken(token: string, secretOverride?: string): MatchPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [body, sig] = parts;
  if (!body || !sig) return null;

  const secret = secretOverride ?? getSessionSecret();
  const expectedSig = crypto.createHmac("sha256", secret).update(body).digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as MatchPayload;
    if (
      typeof parsed.matchId !== "string" ||
      typeof parsed.categoryId !== "string" ||
      !Array.isArray(parsed.questionIds) ||
      typeof parsed.currentIndex !== "number" ||
      typeof parsed.deadlineAt !== "number" ||
      typeof parsed.score !== "number" ||
      !Array.isArray(parsed.outcomes)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createMatchId(): string {
  return crypto.randomUUID();
}
