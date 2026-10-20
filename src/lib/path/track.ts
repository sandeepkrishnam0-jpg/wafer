import type { Example } from "../soc/examples.ts";
import { Simulator } from "../verilog/index.ts";
import { lowerSystemVerilog } from "../sv/lower.ts";

export type PathStage = "Beginner" | "Practice" | "SystemVerilog" | "Signoff";

export type PathNote = { ok: boolean; note: string };

export type PathStop = {
  id: string;
  stage: PathStage;
  title: string;
  coach: string;
  starter: string;
  answer: string;
  top: string;
  probes: string[];
  check: (sim: Simulator) => PathNote;
};

const KEY = "wafer-path-v1";

export function readPathProgress(): Record<string, "ac"> {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Record<string, "ac">) : {};
  } catch {
    return {};
  }
}

export function markPath(id: string, ok: boolean, prev: Record<string, "ac">): Record<string, "ac"> {
  const next = { ...prev };
  if (ok) next[id] = "ac";
  else delete next[id];
  if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

function clocks(sim: Simulator, n: number) {
  for (let i = 0; i < n; i++) sim.stepCycle();
}

function lamp(sim: Simulator): PathNote {
  sim.resetHarness();
  sim.poke("a", 1);
  sim.poke("b", 0);
  const off = sim.peek("y")?.toInt();
  sim.poke("b", 1);
  const on = sim.peek("y")?.toInt();
  if (off === 0 && on === 1) return { ok: true, note: "Both switches on, the lamp is on. One switch off, it is dark. That is AND." };
  return { ok: false, note: `a=1 b=0 gave y=${off ?? "x"}. Then b=1 gave y=${on ?? "x"}. I need 0, then 1.` };
}

function choice(sim: Simulator): PathNote {
  sim.resetHarness();
  sim.poke("a", 1);
  sim.poke("b", 0);
  sim.poke("sel", 0);
  const left = sim.peek("y")?.toInt();
  sim.poke("sel", 1);
  const right = sim.peek("y")?.toInt();
  if (left === 1 && right === 0) return { ok: true, note: "sel 0 picked a. sel 1 picked b. The wave moved the moment sel moved." };
  return { ok: false, note: `sel=0 should copy a (1), I saw ${left ?? "x"}. sel=1 should copy b (0), I saw ${right ?? "x"}.` };
}

export const PATH: PathStop[] = [
  {
    id: "path-and",
    stage: "Beginner",
    title: "The lamp",
    coach: "y lights only when a and b are both 1. Type that as a continuous assign. Then Check. The wave is the answer, not a grade from a compiler you cannot see.",
    top: "glow_and",
    probes: ["a", "b", "y"],
    starter: `module glow_and (\n  input a,\n  input b,\n  output y\n);\n  assign y = 1'b0;\nendmodule\n`,
    answer: `module glow_and (\n  input a,\n  input b,\n  output y\n);\n  assign y = a & b;\nendmodule\n`,
    check: lamp,
  },
  {
    id: "path-mux",
    stage: "Beginner",
    title: "A choice",
    coach: "sel picks a door. 0 copies a. 1 copies b. Still no clock. The output changes in the same moment as the input.",
    top: "glow_mux",
    probes: ["sel", "a", "b", "y"],
    starter: `module glow_mux (\n  input sel,\n  input a,\n  input b,\n  output y\n);\n  assign y = 1'b0;\nendmodule\n`,
    answer: `module glow_mux (\n  input sel,\n  input a,\n  input b,\n  output y\n);\n  assign y = sel ? b : a;\nendmodule\n`,
    check: choice,
  },
  {
    id: "path-cloud",
    stage: "Beginner",
    title: "The cloud",
    coach: "Same mux, written as always @(*) with blocking =. Every input is in the sensitivity. Every path assigns y, or you grow a latch.",
    top: "glow_cloud",
    probes: ["sel", "a", "b", "y"],
    starter: `module glow_cloud (\n  input sel,\n  input a,\n  input b,\n  output reg y\n);\n  always @(*) begin\n    y = 1'b0;\n  end\nendmodule\n`,
    answer: `module glow_cloud (\n  input sel,\n  input a,\n  input b,\n  output reg y\n);\n  always @(*) begin\n    if (sel) y = b;\n    else y = a;\n  end\nendmodule\n`,
    check: choice,
  },
  {
    id: "path-flop",
    stage: "Beginner",
    title: "The clocked notebook",
    coach: "q changes only on the rising clock. Reset writes 0. Otherwise q copies d. Use <= inside the clock. Step the clock and watch q stay put until the edge.",
    top: "glow_ff",
    probes: ["clk", "rst", "d", "q"],
    starter: `module glow_ff (\n  input clk,\n  input rst,\n  input d,\n  output reg q\n);\n  always @(posedge clk) begin\n    q <= 1'b0;\n  end\nendmodule\n`,
    answer: `module glow_ff (\n  input clk,\n  input rst,\n  input d,\n  output reg q\n);\n  always @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else q <= d;\n  end\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      clocks(sim, 2);
      if (sim.peek("q")?.toInt() !== 0) return { ok: false, note: "Reset did not write 0 into q. The if (rst) arm is missing or it uses = instead of <=." };
      sim.poke("d", 1);
      sim.stepCycle();
      if (sim.peek("q")?.toInt() !== 1) return { ok: false, note: "I set d=1 and ticked the clock. q did not become 1." };
      return { ok: true, note: "Reset wrote 0. The next edge copied d. That is a flip-flop." };
    },
  },
  {
    id: "path-safe",
    stage: "Practice",
    title: "No accidental latch",
    coach: "If sel is 1, y is b. If sel is 0, y must become a, not remember b. A missing else is a latch. Signoff cannot time a latch like a flip-flop.",
    top: "glow_safe",
    probes: ["sel", "a", "b", "y"],
    starter: `module glow_safe (\n  input sel,\n  input a,\n  input b,\n  output reg y\n);\n  always @(*) begin\n    if (sel) y = b;\n  end\nendmodule\n`,
    answer: `module glow_safe (\n  input sel,\n  input a,\n  input b,\n  output reg y\n);\n  always @(*) begin\n    if (sel) y = b;\n    else y = a;\n  end\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      sim.poke("a", 0);
      sim.poke("b", 1);
      sim.poke("sel", 1);
      sim.poke("sel", 0);
      const y = sim.peek("y")?.toInt();
      if (y === 0) return { ok: true, note: "sel fell, and y became a (0). Nothing remembered the old 1. No latch." };
      return { ok: false, note: `sel went back to 0 with a=0, but y is ${y ?? "x"}. The else arm is missing, so y remembered b.` };
    },
  },
  {
    id: "path-count",
    stage: "Practice",
    title: "Count the clocks",
    coach: "An 8-bit story starts as 4 bits. Reset writes 0. Every later rising edge adds 1. This is the blink lab, small enough to hold in your head.",
    top: "glow_cnt",
    probes: ["clk", "rst", "q"],
    starter: `module glow_cnt (\n  input clk,\n  input rst,\n  output reg [3:0] q\n);\n  always @(posedge clk) begin\n    if (rst) q <= 0;\n  end\nendmodule\n`,
    answer: `module glow_cnt (\n  input clk,\n  input rst,\n  output reg [3:0] q\n);\n  always @(posedge clk) begin\n    if (rst) q <= 0;\n    else q <= q + 1;\n  end\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      clocks(sim, 2);
      if (sim.peek("q")?.toInt() !== 0) return { ok: false, note: "Reset should leave q at 0." };
      clocks(sim, 3);
      const q = sim.peek("q")?.toInt();
      if (q === 3) return { ok: true, note: "Three clocks after reset, q is 3. 3 mod 16 is 3. At 16 it would wrap to 0." };
      return { ok: false, note: `Three clocks after reset I expected 3. I read ${q ?? "x"}.` };
    },
  },
  {
    id: "path-fsm",
    stage: "Practice",
    title: "Two names, one bit",
    coach: "state 0 is idle and y is 0. go on a clock edge moves to state 1 and y becomes 1. One always block, one clock, <= only.",
    top: "glow_moore",
    probes: ["clk", "rst", "go", "y"],
    starter: `module glow_moore (\n  input clk,\n  input rst,\n  input go,\n  output reg y\n);\n  reg state;\n  always @(posedge clk) begin\n    if (rst) y <= 0;\n  end\nendmodule\n`,
    answer: `module glow_moore (\n  input clk,\n  input rst,\n  input go,\n  output reg y\n);\n  reg state;\n  always @(posedge clk) begin\n    if (rst) begin\n      state <= 0;\n      y <= 0;\n    end else if (!state && go) begin\n      state <= 1;\n      y <= 1;\n    end\n  end\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      clocks(sim, 2);
      if (sim.peek("y")?.toInt() !== 0) return { ok: false, note: "Reset should force y to 0 while you are idle." };
      sim.poke("go", 1);
      sim.stepCycle();
      if (sim.peek("y")?.toInt() !== 1) return { ok: false, note: "go was 1 on the next edge. y should become 1. Idle did not leave." };
      return { ok: true, note: "Idle, then go, then busy. y is the state, not a guess. UART is this machine stretched over ten bits." };
    },
  },
  {
    id: "path-mem",
    stage: "Practice",
    title: "A mailbox",
    coach: "Four boxes hold 1, 2, 4, and 8. addr picks a box. The clock copies that box into q. initial fills the boxes here. Synthesis will not keep initial. A real ROM is a different file.",
    top: "glow_mem",
    probes: ["clk", "addr", "q"],
    starter: `module glow_mem (\n  input clk,\n  input [1:0] addr,\n  output reg [3:0] q\n);\n  reg [3:0] mem [0:3];\n  initial begin\n    mem[0] = 4'h1;\n    mem[1] = 4'h2;\n    mem[2] = 4'h4;\n    mem[3] = 4'h8;\n  end\n  always @(posedge clk) q <= 0;\nendmodule\n`,
    answer: `module glow_mem (\n  input clk,\n  input [1:0] addr,\n  output reg [3:0] q\n);\n  reg [3:0] mem [0:3];\n  initial begin\n    mem[0] = 4'h1;\n    mem[1] = 4'h2;\n    mem[2] = 4'h4;\n    mem[3] = 4'h8;\n  end\n  always @(posedge clk) q <= mem[addr];\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      sim.poke("addr", 2);
      sim.stepCycle();
      const q = sim.peek("q")?.toInt();
      if (q === 4) return { ok: true, note: "Address 2 held 4. q copied it on the clock. PicoSoC's program ROM is this idea with more boxes." };
      return { ok: false, note: `Address 2 should read 4. I read ${q ?? "x"}. Copy mem[addr] on the clock.` };
    },
  },
  {
    id: "path-svff",
    stage: "SystemVerilog",
    title: "Company spelling",
    coach: "Same flop. Write logic and always_ff. Wafer lowers those words onto the Verilog-2001 queue and shows you the wave. It is not a full SystemVerilog simulator. Packages stay in the handbook.",
    top: "glow_svff",
    probes: ["clk", "rst", "d", "q"],
    starter: `module glow_svff (\n  input  logic clk,\n  input  logic rst,\n  input  logic d,\n  output logic q\n);\n  always_ff @(posedge clk) begin\n    q <= 1'b0;\n  end\nendmodule\n`,
    answer: `module glow_svff (\n  input  logic clk,\n  input  logic rst,\n  input  logic d,\n  output logic q\n);\n  always_ff @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else     q <= d;\n  end\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      clocks(sim, 2);
      sim.poke("d", 1);
      sim.stepCycle();
      if (sim.peek("q")?.toInt() === 1) {
        return { ok: true, note: "always_ff ran as a flip-flop. logic on q became reg because the clock writes it. Open the note under the lesson: that is the lowering." };
      }
      return { ok: false, note: "The clock did not copy d into q. Keep always_ff @(posedge clk) and the if (rst) / else q <= d arms." };
    },
  },
  {
    id: "path-svmux",
    stage: "SystemVerilog",
    title: "always_comb",
    coach: "always_comb is the cloud. It builds its own sensitivity list. Both arms must assign y. Wafer rewrites it to always @(*) before the event queue runs.",
    top: "glow_svmux",
    probes: ["sel", "a", "b", "y"],
    starter: `module glow_svmux (\n  input  logic sel,\n  input  logic a,\n  input  logic b,\n  output logic y\n);\n  always_comb begin\n    y = 1'b0;\n  end\nendmodule\n`,
    answer: `module glow_svmux (\n  input  logic sel,\n  input  logic a,\n  input  logic b,\n  output logic y\n);\n  always_comb begin\n    if (sel) y = b;\n    else     y = a;\n  end\nendmodule\n`,
    check: choice,
  },
  {
    id: "path-svenum",
    stage: "SystemVerilog",
    title: "Names, not magic numbers",
    coach: "IDLE and RUN are names. A one-line enum becomes localparams on this queue. go moves IDLE to RUN. y is 1 only in RUN. struct, interface, and assert are still not executed here.",
    top: "glow_enum",
    probes: ["clk", "rst", "go", "y"],
    starter: `module glow_enum (\n  input  logic clk,\n  input  logic rst,\n  input  logic go,\n  output logic y\n);\n  typedef enum logic [1:0] { IDLE = 2'd0, RUN = 2'd1 } st_e;\n  st_e state;\n  always_ff @(posedge clk) begin\n    if (rst) state <= IDLE;\n  end\n  assign y = 1'b0;\nendmodule\n`,
    answer: `module glow_enum (\n  input  logic clk,\n  input  logic rst,\n  input  logic go,\n  output logic y\n);\n  typedef enum logic [1:0] { IDLE = 2'd0, RUN = 2'd1 } st_e;\n  st_e state;\n  always_ff @(posedge clk) begin\n    if (rst) state <= IDLE;\n    else if (go) state <= RUN;\n  end\n  assign y = (state == RUN);\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      clocks(sim, 2);
      if (sim.peek("y")?.toInt() !== 0) return { ok: false, note: "Reset should sit in IDLE, and y should be 0." };
      sim.poke("go", 1);
      sim.stepCycle();
      if (sim.peek("y")?.toInt() !== 1) return { ok: false, note: "go should move the state to RUN, and y should become 1." };
      return { ok: true, note: "The name RUN survived as a localparam. y is 1 only there. That is as much enum as this queue runs." };
    },
  },
  {
    id: "path-sign",
    stage: "Signoff",
    title: "Then the factory",
    coach: "One clock. Reset is data sampled on that clock, not a second clock. When Check is green, open Forge and run the ten steps. Then do Levels. The 999 problems are the drill. This path is the order.",
    top: "glow_sign",
    probes: ["clk", "rst", "d", "q"],
    starter: `module glow_sign (\n  input clk,\n  input rst,\n  input d,\n  output reg q\n);\n  always @(posedge clk or posedge rst) begin\n    if (rst) q <= 1'b0;\n    else q <= d;\n  end\nendmodule\n`,
    answer: `module glow_sign (\n  input clk,\n  input rst,\n  input d,\n  output reg q\n);\n  always @(posedge clk) begin\n    if (rst) q <= 1'b0;\n    else q <= d;\n  end\nendmodule\n`,
    check: (sim) => {
      sim.resetHarness();
      const early = sim.peek("q")?.toInt();
      if (early === 0) {
        return { ok: false, note: "q cleared before any clock. rst is in the sensitivity list, so this is async. Keep only posedge clk, and sample rst inside." };
      }
      clocks(sim, 2);
      if (sim.peek("q")?.toInt() !== 0) return { ok: false, note: "Two clocks with rst held should write 0." };
      sim.poke("d", 1);
      sim.stepCycle();
      if (sim.peek("q")?.toInt() !== 1) return { ok: false, note: "After reset released, one clock should copy d." };
      return { ok: true, note: "One clock, sync reset, q follows d. Open Forge for the ten-step deck. Open Levels when you want the drill." };
    },
  },
];

export function pathById(id: string): PathStop {
  return PATH.find((p) => p.id === id) ?? PATH[0]!;
}

export function pathExample(stop: PathStop): Example {
  return {
    id: stop.id,
    name: stop.title,
    blurb: stop.coach,
    top: stop.top,
    source: stop.starter,
    probes: stop.probes,
    drivers: [],
    runCycles: 0,
    die: { blocks: [], links: [] },
    memViews: [],
  };
}

export function runPath(stop: PathStop, source: string): PathNote {
  try {
    const sim = Simulator.fromSource(source, stop.top);
    return stop.check(sim);
  } catch (e) {
    return { ok: false, note: e instanceof Error ? e.message : String(e) };
  }
}

export function pathLowerNotes(source: string): string[] {
  try {
    return lowerSystemVerilog(source).notes;
  } catch {
    return [];
  }
}
