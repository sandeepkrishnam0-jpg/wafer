const KEY = "wafer-analog-v1";

export type AnalogSave = {
  ac: number[];
  knobs: Record<string, Record<string, number>>;
};

export function emptyAnalog(): AnalogSave {
  return { ac: [], knobs: {} };
}

export function readAnalog(): AnalogSave {
  if (typeof localStorage === "undefined") return emptyAnalog();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyAnalog();
    const parsed = JSON.parse(raw) as AnalogSave;
    return {
      ac: Array.isArray(parsed.ac) ? parsed.ac.filter((n) => typeof n === "number") : [],
      knobs: parsed.knobs && typeof parsed.knobs === "object" ? parsed.knobs : {},
    };
  } catch {
    return emptyAnalog();
  }
}

export function writeAnalog(save: AnalogSave): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(save));
}
