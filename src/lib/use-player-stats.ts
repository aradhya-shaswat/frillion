"use client";

import { useSyncExternalStore } from "react";
import { STATS_STORAGE_KEY, createEmptyPlayerStats, loadPlayerStats } from "./storage";
import type { PlayerStats } from "./types";

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedStats: PlayerStats = createEmptyPlayerStats();
const SERVER_SNAPSHOT: PlayerStats = createEmptyPlayerStats();

function readSnapshot(): PlayerStats {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STATS_STORAGE_KEY);
  } catch {
    return SERVER_SNAPSHOT;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedStats = loadPlayerStats();
  }
  return cachedStats;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STATS_STORAGE_KEY) {
      cachedRaw = null;
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function notifyPlayerStatsChanged(): void {
  cachedRaw = null;
  for (const listener of listeners) {
    listener();
  }
}

export function usePlayerStats(): PlayerStats {
  return useSyncExternalStore(subscribe, readSnapshot, () => SERVER_SNAPSHOT);
}
