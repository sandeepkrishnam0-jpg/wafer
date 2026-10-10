import type { ProgressEntry } from "./types";

const KEY = "wafer-learn-progress-v1";

export function readProgress(): Record<string, ProgressEntry> {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ProgressEntry>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function writeProgress(next: Record<string, ProgressEntry>): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function markAttempt(id: string, patch: Partial<ProgressEntry>): Record<string, ProgressEntry> {
  const cur = readProgress();
  const prev = cur[id];
  const status = patch.status === "ac" || prev?.status === "ac" ? "ac" : "attempted";
  cur[id] = { status, at: Date.now(), ms: patch.ms ?? prev?.ms };
  writeProgress(cur);
  return cur;
}

export function countSolved(progress: Record<string, ProgressEntry>): number {
  return Object.values(progress).filter((p) => p.status === "ac").length;
}
