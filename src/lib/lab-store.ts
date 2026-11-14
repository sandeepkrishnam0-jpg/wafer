import { create } from "zustand";
import { Simulator, VerilogError, type CompileError, type Snapshot } from "@/lib/verilog";
import { EXAMPLES, exampleById, type Example } from "@/lib/soc/examples";
import { tapeoutById, tapeoutToExample } from "@/lib/soc/tapeout";
import { judgeProblem, loadProblem, markAttempt, readProgress, type JudgeResult, type LearnProblem, type ProgressEntry } from "@/lib/learn";
import { problemToExample } from "@/lib/learn/as-example";
import { markPath, pathById, pathExample, PATH, readPathProgress, runPath, type PathNote } from "@/lib/path/track";
import { deskById, deskExample, DESK, markDesk, readDeskProgress, runDesk } from "@/lib/desk/track";

export type MobileTab = "code" | "die" | "waves" | "probe" | "list";
export type Workspace = "lab" | "tapeout" | "book" | "learn" | "forge" | "analog";
export type FlowStage = "spec" | "rtl" | "sim" | "lint" | "sdc" | "synth" | "pnr" | "gds";

type LabState = {
  workspace: Workspace;
  exampleId: string;
  source: string;
  example: Example;
  sim: Simulator | null;
  snap: Snapshot | null;
  errors: CompileError[];
  probes: string[];
  drivers: Record<string, number>;
  running: boolean;
  helpOpen: boolean;
  mobileTab: MobileTab;
  dirty: boolean;
  bookQuery: string;
  bookId: string;
  pickerOpen: boolean;
  learnId: string;
  learnProblem: LearnProblem | null;
  learnResult: JudgeResult | null;
  learnShowSolution: boolean;
  learnProgress: Record<string, ProgressEntry>;
  learnBusy: boolean;
  learnQuery: string;
  learnDiff: "All" | "Easy" | "Medium" | "Hard" | "Expert";
  learnTrack: "levels" | "cmos" | "path" | "desk";
  pathId: string;
  pathResult: PathNote | null;
  pathProgress: Record<string, "ac">;
  deskId: string;
  deskResult: PathNote | null;
  deskProgress: Record<string, "ac">;
  flowStage: FlowStage;
  clockNs: number;
  setWorkspace: (w: Workspace) => void;
  loadExample: (id: string) => void;
  loadTapeout: (id: string) => void;
  loadLearn: (id: string) => Promise<void>;
  submitLearn: () => void;
  setLearnShowSolution: (v: boolean) => void;
  setLearnQuery: (q: string) => void;
  setLearnDiff: (d: LabState["learnDiff"]) => void;
  setLearnTrack: (t: LabState["learnTrack"]) => void;
  loadPath: (id: string) => void;
  checkPath: () => void;
  loadDesk: (id: string) => void;
  checkDesk: () => void;
  resetLearnCode: () => void;
  setSource: (source: string) => void;
  compile: (opts?: { run?: boolean }) => void;
  reset: () => void;
  step: () => void;
  run: (n?: number) => void;
  stop: () => void;
  toggleProbe: (name: string) => void;
  setDriver: (name: string, value: number) => void;
  setHelpOpen: (v: boolean) => void;
  setMobileTab: (t: MobileTab) => void;
  setBookQuery: (q: string) => void;
  setBookId: (id: string) => void;
  setPickerOpen: (v: boolean) => void;
  setFlowStage: (s: FlowStage) => void;
  setClockNs: (n: number) => void;
};

function applyDrivers(sim: Simulator, drivers: Record<string, number>): void {
  for (const [name, value] of Object.entries(drivers)) {
    try {
      sim.poke(name, value);
    } catch {
      /* net may not exist yet */
    }
  }
}

function applyStimulus(sim: Simulator, example: Example, cycle: number): void {
  if (!example.stimulus) return;
  for (const s of example.stimulus) {
    if (s.at === cycle) {
      for (const [name, value] of Object.entries(s.poke)) {
        try {
          sim.poke(name, value);
        } catch {
          /* ignore */
        }
      }
    }
  }
}

function bootExample(ex: Example, source?: string): Pick<LabState, "sim" | "snap" | "errors" | "probes" | "drivers"> {
  const drivers: Record<string, number> = {};
  for (const d of ex.drivers) drivers[d.name] = d.value;
  try {
    const sim = Simulator.fromSource(source ?? ex.source, ex.top);
    sim.setProbes(ex.probes);
    sim.resetHarness();
    applyDrivers(sim, drivers);
    const n = ex.runCycles;
    for (let i = 0; i < n; i++) {
      applyStimulus(sim, ex, sim.cycle + 1);
      sim.stepCycle();
    }
    return { sim, snap: sim.snapshot(), errors: [], probes: [...ex.probes], drivers };
  } catch (e) {
    const err: CompileError =
      e instanceof VerilogError
        ? { line: e.line, col: e.col, message: e.message }
        : { line: 1, col: 1, message: e instanceof Error ? e.message : String(e) };
    return { sim: null, snap: null, errors: [err], probes: [...ex.probes], drivers };
  }
}

const initial = exampleById("picocore");
const booted = bootExample(initial);

export const useLab = create<LabState>((set, get) => ({
  workspace: "lab",
  exampleId: initial.id,
  source: initial.source,
  example: initial,
  sim: booted.sim,
  snap: booted.snap,
  errors: booted.errors,
  probes: booted.probes,
  drivers: booted.drivers,
  running: false,
  helpOpen: false,
  mobileTab: "list",
  dirty: false,
  bookQuery: "",
  bookId: "",
  pickerOpen: false,
  learnId: "L01-001",
  learnProblem: null,
  learnResult: null,
  learnShowSolution: false,
  learnProgress: typeof window === "undefined" ? {} : readProgress(),
  learnBusy: false,
  learnQuery: "",
  learnDiff: "All",
  learnTrack: "levels",
  pathId: "path-and",
  pathResult: null,
  pathProgress: typeof window === "undefined" ? {} : readPathProgress(),
  deskId: "desk-fifo",
  deskResult: null,
  deskProgress: typeof window === "undefined" ? {} : readDeskProgress(),
  flowStage: "sim",
  clockNs: 20,

  setWorkspace: (workspace) => {
    set({ workspace, pickerOpen: false, running: false });
    if (workspace === "tapeout" && get().example.chapter !== "tapeout") {
      get().loadTapeout("P100");
      set({ mobileTab: "list" });
    } else if (workspace === "lab" && (get().example.chapter === "tapeout" || get().example.id.startsWith("path-") || get().example.id.startsWith("desk-"))) {
      get().loadExample("picocore");
    } else if (workspace === "tapeout") {
      set({ mobileTab: "list" });
    } else if (workspace === "learn") {
      set({ mobileTab: "list" });
      const track = get().learnTrack;
      if (track !== "path" && track !== "desk" && !get().learnProblem) void get().loadLearn(get().learnId || "L01-001");
    }
  },

  loadExample: (id) => {
    const ex = exampleById(id);
    const next = bootExample(ex);
    set({
      workspace: "lab",
      exampleId: ex.id,
      example: ex,
      source: ex.source,
      dirty: false,
      running: false,
      pickerOpen: false,
      ...next,
    });
  },

  loadTapeout: (id) => {
    const ex = tapeoutToExample(tapeoutById(id));
    const next = bootExample(ex);
    set({
      workspace: "tapeout",
      exampleId: ex.id,
      example: ex,
      source: ex.source,
      dirty: false,
      running: false,
      pickerOpen: false,
      mobileTab: "code",
      ...next,
    });
  },

  loadLearn: async (id) => {
    set({ learnBusy: true, learnResult: null, learnShowSolution: false, workspace: "learn" });
    const p = await loadProblem(id);
    if (!p) {
      set({ learnBusy: false });
      return;
    }
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem(`wafer-learn-src:${id}`) : null;
    const source = saved && saved.length > 20 ? saved : p.stub;
    const ex = problemToExample(p, source);
    const next = bootExample(ex);
    set({
      workspace: "learn",
      learnId: id,
      learnTrack: id.startsWith("C") ? "cmos" : "levels",
      learnProblem: p,
      exampleId: p.id,
      example: ex,
      source,
      dirty: false,
      running: false,
      pickerOpen: false,
      learnBusy: false,
      mobileTab: "code",
      ...next,
    });
  },

  submitLearn: () => {
    const { learnProblem, source } = get();
    if (!learnProblem) return;
    const result = judgeProblem(learnProblem, source);
    const progress = markAttempt(learnProblem.id, {
      status: result.status === "accepted" ? "ac" : "attempted",
      ms: result.ms,
    });
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(`wafer-learn-src:${learnProblem.id}`, source);
    }
    set({ learnResult: result, learnProgress: progress });
    get().compile({ run: true });
  },

  setLearnShowSolution: (learnShowSolution) => {
    if (get().learnTrack === "path") {
      const stop = pathById(get().pathId);
      if (learnShowSolution) set({ source: stop.answer, dirty: true, learnShowSolution });
      else set({ learnShowSolution });
      return;
    }
    if (get().learnTrack === "desk") {
      const stop = deskById(get().deskId);
      if (learnShowSolution) set({ source: stop.answer, dirty: true, learnShowSolution });
      else set({ learnShowSolution });
      return;
    }
    const p = get().learnProblem;
    if (learnShowSolution && p) set({ source: p.golden, dirty: true, learnShowSolution });
    else set({ learnShowSolution });
  },

  setLearnQuery: (learnQuery) => set({ learnQuery }),
  setLearnDiff: (learnDiff) => set({ learnDiff }),
  setLearnTrack: (learnTrack) => {
    set({ learnTrack });
    const id = get().learnId;
    if (learnTrack === "path") get().loadPath(get().pathId || PATH[0]!.id);
    if (learnTrack === "desk") get().loadDesk(get().deskId || DESK[0]!.id);
    if (learnTrack === "cmos" && !id.startsWith("C")) void get().loadLearn("C01-001");
    if (learnTrack === "levels") {
      const p = get().learnProblem;
      if (!p || !p.id.startsWith("L")) void get().loadLearn(id.startsWith("L") ? id : "L01-001");
    }
  },

  loadPath: (id) => {
    const stop = pathById(id);
    const example = pathExample(stop);
    const booted = bootExample(example, stop.starter);
    set({
      learnTrack: "path",
      pathId: stop.id,
      pathResult: null,
      learnProblem: null,
      learnResult: null,
      learnShowSolution: false,
      source: stop.starter,
      example,
      exampleId: stop.id,
      dirty: false,
      ...booted,
    });
  },

  checkPath: () => {
    const stop = pathById(get().pathId);
    const pathResult = runPath(stop, get().source);
    const pathProgress = markPath(stop.id, pathResult.ok, get().pathProgress);
    set({ pathResult, pathProgress });
    get().compile({ run: true });
  },

  loadDesk: (id) => {
    const stop = deskById(id);
    const example = deskExample(stop);
    const booted = bootExample(example, stop.starter);
    set({
      learnTrack: "desk",
      deskId: stop.id,
      deskResult: null,
      learnProblem: null,
      learnResult: null,
      learnShowSolution: false,
      source: stop.starter,
      example,
      exampleId: stop.id,
      dirty: false,
      ...booted,
    });
  },

  checkDesk: () => {
    const stop = deskById(get().deskId);
    const deskResult = runDesk(stop, get().source);
    const deskProgress = markDesk(stop.id, deskResult.ok, get().deskProgress);
    set({ deskResult, deskProgress });
    get().compile({ run: true });
  },

  resetLearnCode: () => {
    if (get().learnTrack === "path") {
      const stop = pathById(get().pathId);
      set({ source: stop.starter, dirty: true, pathResult: null, learnShowSolution: false });
      return;
    }
    if (get().learnTrack === "desk") {
      const stop = deskById(get().deskId);
      set({ source: stop.starter, dirty: true, deskResult: null, learnShowSolution: false });
      return;
    }
    const p = get().learnProblem;
    if (!p) return;
    set({ source: p.stub, dirty: true, learnResult: null, learnShowSolution: false });
  },

  setSource: (source) => set({ source, dirty: true }),

  compile: ({ run = true } = {}) => {
    const { source, example, drivers, probes } = get();
    try {
      const sim = Simulator.fromSource(source, example.top);
      sim.setProbes(probes);
      sim.resetHarness();
      applyDrivers(sim, drivers);
      if (run) {
        for (let i = 0; i < example.runCycles; i++) {
          applyStimulus(sim, example, sim.cycle + 1);
          sim.stepCycle();
        }
      }
      set({ sim, snap: sim.snapshot(), errors: [], dirty: false, running: false });
    } catch (e) {
      const err: CompileError =
        e instanceof VerilogError
          ? { line: e.line, col: e.col, message: e.message }
          : { line: 1, col: 1, message: e instanceof Error ? e.message : String(e) };
      set({ sim: null, snap: null, errors: [err], running: false });
    }
  },

  reset: () => {
    const { sim, drivers, probes } = get();
    if (!sim) {
      get().compile({ run: false });
      return;
    }
    sim.setProbes(probes);
    sim.resetHarness();
    applyDrivers(sim, drivers);
    set({ snap: sim.snapshot(), running: false });
  },

  step: () => {
    const { sim, example, running } = get();
    if (!sim) {
      get().compile({ run: false });
      return;
    }
    applyStimulus(sim, example, sim.cycle + 1);
    sim.stepCycle();
    set({ snap: sim.snapshot(), running: running && !sim.finished });
  },

  run: (n = 64) => {
    const st = get();
    if (!st.sim) {
      st.compile({ run: false });
    }
    const { sim, example } = get();
    if (!sim) return;
    set({ running: true });
    const target = sim.cycle + n;
    const tick = () => {
      const cur = get();
      if (!cur.running || !cur.sim || cur.sim.finished || cur.sim.cycle >= target) {
        set({ running: false, snap: cur.sim?.snapshot() ?? cur.snap });
        return;
      }
      for (let i = 0; i < 4; i++) {
        if (cur.sim.cycle >= target || cur.sim.finished) break;
        applyStimulus(cur.sim, example, cur.sim.cycle + 1);
        cur.sim.stepCycle();
      }
      set({ snap: cur.sim.snapshot() });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },

  stop: () => set({ running: false }),

  toggleProbe: (name) => {
    const { probes, sim } = get();
    const next = probes.includes(name) ? probes.filter((p) => p !== name) : [...probes, name];
    if (sim) sim.setProbes(next);
    set({ probes: next, snap: sim?.snapshot() ?? get().snap });
  },

  setDriver: (name, value) => {
    const { drivers, sim } = get();
    const next = { ...drivers, [name]: value };
    if (sim) {
      try {
        sim.poke(name, value);
        set({ drivers: next, snap: sim.snapshot() });
        return;
      } catch {
        /* ignore */
      }
    }
    set({ drivers: next });
  },

  setHelpOpen: (helpOpen) => set({ helpOpen }),
  setMobileTab: (mobileTab) => set({ mobileTab }),
  setBookQuery: (bookQuery) => set({ bookQuery }),
  setBookId: (bookId) => set({ bookId, workspace: "book" }),
  setPickerOpen: (pickerOpen) => set({ pickerOpen }),
  setFlowStage: (flowStage) => set({ flowStage }),
  setClockNs: (n) => set({ clockNs: Math.min(40, Math.max(4, Math.round(n))) }),
}));

export { EXAMPLES };
