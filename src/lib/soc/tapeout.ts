import type { DieBlock, DieLink, Example } from "@/lib/soc/examples";
import { TAPEOUT, type TapeoutMeta } from "@/lib/soc/tapeout-catalog";

export { TAPEOUT, type TapeoutMeta };

export type TrackId =
  | "combo"
  | "flops"
  | "serial"
  | "bus"
  | "cdc"
  | "cpu"
  | "tpu"
  | "dft"
  | "bringup";

export const TRACKS: { id: TrackId; label: string; hint: string }[] = [
  { id: "combo", label: "Combo", hint: "Gates, ALU, mux" },
  { id: "flops", label: "Flops", hint: "Counters, PWM, FSM" },
  { id: "serial", label: "Serial", hint: "UART, SPI, shift" },
  { id: "bus", label: "Bus", hint: "FIFO, Wishbone, AXI" },
  { id: "cdc", label: "CDC", hint: "2FF, Gray, ICG" },
  { id: "cpu", label: "CPU", hint: "PC, decode, pipe" },
  { id: "tpu", label: "TPU", hint: "MAC, ReLU, MXU" },
  { id: "dft", label: "DFT", hint: "Scan, BIST, ECC" },
  { id: "bringup", label: "Bring-up", hint: "Pads, ID, GDS" },
];

const TRACK_IDS: Record<TrackId, number[]> = {
  tpu: [57, 58, 59, 60, 61],
  cdc: [39, 40, 41, 42, 43, 65, 77],
  dft: [47, 62, 63, 64, 90, 95, 96, 97, 98, 99],
  bringup: [73, 74, 75, 76, 79, 80, 81, 82, 83, 89, 94, 100],
  cpu: [48, 49, 50, 51, 52, 53, 54, 55, 56, 84, 85, 88],
  serial: [10, 17, 18, 21, 22, 35, 36, 46, 78, 93],
  bus: [23, 24, 25, 26, 27, 28, 29, 32, 33, 34, 37, 66, 67, 68],
  flops: [6, 7, 8, 9, 16, 19, 20, 30, 31, 38, 44, 45],
  combo: [],
};

export function trackOf(id: string): TrackId {
  const n = Number(id.slice(1));
  for (const t of TRACKS) {
    if (t.id !== "combo" && TRACK_IDS[t.id].includes(n)) return t.id;
  }
  return "combo";
}

export function tapeoutById(id: string): TapeoutMeta {
  return TAPEOUT.find((p) => p.id === id) ?? TAPEOUT[TAPEOUT.length - 1]!;
}

function dieFor(p: TapeoutMeta): { blocks: DieBlock[]; links: DieLink[] } {
  const ins = p.i.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean);
  const outs = p.o.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean);
  const seq = p.kind === "seq";
  const blocks: DieBlock[] = [
    {
      id: "core",
      label: p.id,
      sub: seq ? "posedge / NBA" : "combo cloud",
      x: 28,
      y: seq ? 18 : 22,
      w: 44,
      h: seq ? 48 : 56,
      kind: seq ? "core" : "alu",
      nets: outs.slice(0, 3).map((n) => ({ label: n.toUpperCase().slice(0, 8), net: n.replace(/\[.*$/, "") })),
    },
  ];
  const links: DieLink[] = [];
  if (ins.length) {
    blocks.push({
      id: "in",
      label: "INPUTS",
      sub: ins.slice(0, 4).join(" · "),
      x: 6,
      y: 22,
      w: 18,
      h: 52,
      kind: "io",
      nets: ins.filter((n) => n !== "clk" && !n.startsWith("rst")).slice(0, 3).map((n) => ({
        label: n.toUpperCase().slice(0, 8),
        net: n.replace(/\[.*$/, ""),
      })),
    });
    links.push({ from: "in", to: "core" });
  }
  if (outs.length) {
    blocks.push({
      id: "out",
      label: "PADS",
      sub: outs.slice(0, 3).join(" · "),
      x: 76,
      y: 22,
      w: 18,
      h: 52,
      kind: "io",
      nets: outs.slice(0, 3).map((n) => ({ label: n.toUpperCase().slice(0, 8), net: n.replace(/\[.*$/, "") })),
    });
    links.push({ from: "core", to: "out" });
  }
  if (seq) {
    blocks.push({
      id: "clk",
      label: "CLK / RST",
      sub: "20 ns SDC · TT tile",
      x: 6,
      y: 78,
      w: 88,
      h: 14,
      kind: "clk",
      nets: [
        { label: "CLK", net: "clk" },
        { label: "RST", net: p.i.includes("rst_n") ? "rst_n_async" : "rst" },
      ].filter((n) => p.probes.includes(n.net) || n.net === "clk"),
    });
    links.push({ from: "clk", to: "core" });
  }
  return { blocks, links };
}

export function tapeoutToExample(p: TapeoutMeta): Example {
  const probes = p.probes.filter((n) => n !== "pad" || p.id === "P094");
  return {
    id: p.id,
    name: `${p.id}`,
    blurb: `${p.title} — ${p.rel || p.why}`,
    top: "dut",
    source: p.source,
    probes: probes.slice(0, 12),
    drivers: p.drivers,
    stimulus: p.stimulus.length ? p.stimulus : undefined,
    runCycles: p.runCycles,
    die: dieFor(p),
    memViews: [],
    chapter: "tapeout",
    diff: p.diff,
    contract: { i: p.i, o: p.o, rel: p.rel },
    why: p.why,
    clkNote: p.clk,
    fail: p.fail,
    flow: p.flow,
  };
}

export const PIPELINE = [
  { id: "spec", label: "Spec" },
  { id: "rtl", label: "RTL" },
  { id: "sim", label: "Sim" },
  { id: "lint", label: "Lint" },
  { id: "sdc", label: "SDC" },
  { id: "synth", label: "Synth" },
  { id: "pnr", label: "P&R" },
  { id: "gds", label: "GDS" },
] as const;
