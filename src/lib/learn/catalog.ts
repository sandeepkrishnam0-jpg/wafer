import metaJson from "./catalog-meta.json";
import cmosMetaJson from "./cmos-meta.json";
import type { LearnMeta, LearnPack, LearnProblem } from "./types";

const META = metaJson as { count: number; problems: LearnMeta[] };
const CMOS = cmosMetaJson as { count: number; problems: LearnMeta[] };

export const LEARN_META: LearnMeta[] = META.problems;
export const LEARN_COUNT = META.count;
export const CMOS_META: LearnMeta[] = CMOS.problems;
export const CMOS_COUNT = CMOS.count;

const packCache = new Map<number, Record<string, LearnPack>>();
let cmosPack: Record<string, LearnPack> | null = null;

const LOADERS: Record<number, () => Promise<{ default: Record<string, LearnPack> }>> = {
  1: () => import("./L01.json"),
  2: () => import("./L02.json"),
  3: () => import("./L03.json"),
  4: () => import("./L04.json"),
  5: () => import("./L05.json"),
  6: () => import("./L06.json"),
  7: () => import("./L07.json"),
  8: () => import("./L08.json"),
  9: () => import("./L09.json"),
  10: () => import("./L10.json"),
};

export function metaById(id: string): LearnMeta | undefined {
  if (id.startsWith("C")) return CMOS_META.find((p) => p.id === id);
  return LEARN_META.find((p) => p.id === id);
}

async function unpack(mod: unknown): Promise<Record<string, LearnPack>> {
  const raw = mod as { default?: Record<string, LearnPack> };
  return raw.default ?? (mod as Record<string, LearnPack>);
}

export async function loadPack(level: number): Promise<Record<string, LearnPack>> {
  const hit = packCache.get(level);
  if (hit) return hit;
  const loader = LOADERS[level];
  if (!loader) return {};
  const data = await unpack(await loader());
  packCache.set(level, data);
  return data;
}

async function loadCmosPack(): Promise<Record<string, LearnPack>> {
  if (cmosPack) return cmosPack;
  cmosPack = await unpack(await import("./cmos.json"));
  return cmosPack;
}

export async function loadProblem(id: string): Promise<LearnProblem | null> {
  const meta = metaById(id);
  if (!meta) return null;
  const pack = id.startsWith("C") ? await loadCmosPack() : await loadPack(meta.level);
  const body = pack[id];
  if (!body) return null;
  return { ...meta, ...body };
}

export const DIFFS = ["Easy", "Medium", "Hard", "Expert"] as const;

export function levelLabel(level: number): string {
  const row = LEARN_META.find((p) => p.level === level);
  return row ? `L${String(level).padStart(2, "0")} ${row.tags[1] ?? row.tags[0]}` : `L${level}`;
}
