import { PIPELINE } from "@/lib/soc/tapeout";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const STAGE_ARTICLE: Record<string, string> = {
  spec: "io-contract",
  rtl: "blocking-nba",
  sim: "wafer-tools",
  lint: "inferred-latch",
  sdc: "sdc-clock",
  synth: "synth-mismatch",
  pnr: "sta-setup",
  gds: "openlane-drc",
};

const STAGE_HINT: Record<string, string> = {
  spec: "Specification. What the block must do, in inputs, outputs, and a relation.",
  rtl: "Register-transfer level. The Verilog you wrote, after the parser builds it.",
  sim: "Simulation. The event queue. This step is real.",
  lint: "Lint. A reading of the source for risky patterns, such as an accidental latch.",
  sdc: "Synopsys Design Constraints. The clock period and the delays at the pins.",
  synth: "Logic synthesis. Simple assigns become gates. Case, memory, and wide operators stay blocks.",
  pnr: "Place and route. Cells on a grid, one track per net, then a simple timing check.",
  gds: "GDSII. A teaching layout file of rectangles. Not a foundry tape-out.",
};

export function FlowStrip() {
  const stage = useLab((s) => s.flowStage);
  const setStage = useLab((s) => s.setFlowStage);
  const setBookId = useLab((s) => s.setBookId);
  const setMobileTab = useLab((s) => s.setMobileTab);
  const workspace = useLab((s) => s.workspace);
  if (workspace === "book" || workspace === "learn") return null;

  return (
    <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-border px-2 py-1 scrollbar-thin md:px-3">
      {PIPELINE.map((s, i) => {
        const current = stage === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setStage(s.id);
              if (s.id !== "sim") setMobileTab("die");
            }}
            onDoubleClick={() => setBookId(STAGE_ARTICLE[s.id] ?? "nvidia-google")}
            title={STAGE_HINT[s.id] ?? "Click to open this stage. Double-click for the handbook page."}
            className={cn(
              "flex h-8 shrink-0 items-center gap-1 rounded-sm px-1.5 font-mono text-2xs uppercase tracking-wide sm:px-2",
              current ? "bg-elevated text-fg" : "text-faint hover:text-muted",
            )}
          >
            <span className={cn("size-1.5 rounded-full", current ? "bg-phosphor" : "bg-line")} />
            {s.label}
            {i < PIPELINE.length - 1 && <span className="ml-0.5 text-line">/</span>}
          </button>
        );
      })}
      <span className="ml-auto hidden shrink-0 pl-2 font-mono text-2xs text-faint lg:inline">
        Simulation is real. Synthesis maps gates. This is not a foundry kit.
      </span>
    </div>
  );
}
