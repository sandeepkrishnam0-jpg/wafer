import { compilePhysical } from "../pd/physical.ts";
import { LEVELS, textbookMarkdown, type Level } from "./levels.ts";
import { notebookPdf } from "./pdf.ts";
import { zipStore, type ZipEntry } from "./zip.ts";

const enc = new TextEncoder();

function text(s: string): Uint8Array {
  return enc.encode(s);
}

export function signoffFiles(opts: {
  name: string;
  top: string;
  source: string;
  analogNote?: string;
}): ZipEntry[] {
  let pd: ReturnType<typeof compilePhysical> | null = null;
  let fail = "";
  try {
    pd = compilePhysical(opts.source, opts.top);
  } catch (err) {
    fail = err instanceof Error ? err.message : "mapper failed";
  }
  const readme = [
    `Wafer signoff pack — ${opts.name}`,
    `Top: ${pd?.top || opts.top}`,
    "",
    "This is a teaching pack. Sim in the app is a real event queue.",
    "The netlist, DEF, timing, and GDS come from the educational mapper.",
    "They are not OpenROAD, PrimeTime, or a foundry stream.",
    "",
    fail || pd?.note || "No physical result.",
    pd ? `WNS ${pd.wns.toFixed(2)} ns at a ${pd.period} ns clock. Hold ${pd.holdWns.toFixed(2)} ns.` : "",
    pd ? `Gates ${pd.gates.length}. Routes ${pd.routes.filter((r) => r.ok).length}/${pd.routes.length}.` : "",
    "",
    "Files: rtl.v, netlist.v, placed.def, routed.def, timing.txt, design.gds, analog.txt, notes.md.",
    "",
  ]
    .filter((line) => line !== undefined)
    .join("\n");
  return [
    { name: "README.txt", data: text(readme) },
    { name: "rtl.v", data: text(opts.source.endsWith("\n") ? opts.source : `${opts.source}\n`) },
    { name: "netlist.v", data: text(pd?.netlist || "// mapper produced no netlist\n") },
    { name: "placed.def", data: text(pd?.defPlaced || "") },
    { name: "routed.def", data: text(pd?.defRouted || "") },
    { name: "timing.txt", data: text(pd?.timing || fail || "no timing\n") },
    { name: "design.gds", data: pd?.gds ?? new Uint8Array() },
    { name: "analog.txt", data: text(opts.analogNote ?? "No analog readings were attached.\n") },
    { name: "notes.md", data: text(textbookMarkdown()) },
  ];
}

export function signoffZip(opts: { name: string; top: string; source: string; analogNote?: string }): Uint8Array {
  return zipStore(signoffFiles(opts));
}

export function analogNotebookPdf(readings: string[]): Uint8Array {
  const pages = [textbookMarkdown(), "", "Your bench, this download", ...readings];
  return notebookPdf(pages);
}

export function readingsFromKnobs(knobs: Record<string, Record<string, number>>, ac: number[]): string[] {
  return LEVELS.map((level) => readingLine(level, knobs[String(level.id)] ?? level.defaults, ac.includes(level.id)));
}

function readingLine(level: Level, k: Record<string, number>, done: boolean): string {
  const row = level.eval(k);
  const nums = row.metrics.map((m) => `${m.label} ${m.value}`).join(", ");
  return `Level ${level.id} ${level.title}: ${done || row.pass ? "in window" : "outside"}. ${nums}`;
}
