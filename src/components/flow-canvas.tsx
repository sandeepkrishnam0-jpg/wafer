import { useMemo, useState } from "react";
import { analyzeFlow, gdsSketch, type FlowCell, type FlowReport } from "@/lib/flow/analyze";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const KIND: Record<FlowCell["kind"], string> = {
  combo: "fill-accent/25 stroke-accent",
  seq: "fill-phosphor/20 stroke-phosphor",
  macro: "fill-warn/20 stroke-warn",
};

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function FlowCanvas() {
  const stage = useLab((s) => s.flowStage);
  const source = useLab((s) => s.source);
  const example = useLab((s) => s.example);
  const snap = useLab((s) => s.snap);
  const errors = useLab((s) => s.errors);
  const report = useMemo(() => analyzeFlow(source), [source]);
  const [picked, setPicked] = useState<string | null>(null);
  const cell = report.cells.find((c) => c.id === picked) ?? report.cells[0];

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <span className="font-mono text-2xs tracking-wide text-muted uppercase">{titleOf(stage)}</span>
        <span className="truncate font-mono text-2xs text-faint">teaching model · not Yosys or a PDK</span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 scrollbar-thin">
        {stage === "spec" && <Spec report={report} rel={example.contract?.rel} blurb={example.blurb} />}
        {stage === "rtl" && <Rtl report={report} />}
        {stage === "lint" && <Lint report={report} simErrors={errors.length} />}
        {stage === "sdc" && <Sdc text={report.sdc} />}
        {stage === "synth" && <Synth report={report} picked={cell} onPick={setPicked} />}
        {stage === "pnr" && <PlaceRoute report={report} picked={cell} onPick={setPicked} />}
        {stage === "gds" && <Gds report={report} top={example.top} />}
        {stage === "sim" && (
          <p className="text-xs leading-relaxed text-muted">
            Simulation is the die and the waves. Time is {snap?.time ?? 0} ns, cycle {snap?.cycle ?? 0}. Click a wave to
            scrub. Step and Run advance the event queue.
          </p>
        )}
      </div>
    </div>
  );
}

function titleOf(stage: string): string {
  const map: Record<string, string> = {
    spec: "Spec",
    rtl: "RTL elaborated",
    sim: "Simulation",
    lint: "Lint",
    sdc: "Timing constraints",
    synth: "Logic synthesis",
    pnr: "Floorplan, place, route",
    gds: "GDS sketch",
  };
  return map[stage] ?? stage;
}

function Spec({ report, rel, blurb }: { report: FlowReport; rel?: string; blurb: string }) {
  const ports = report.modules[0]?.ports ?? [];
  return (
    <div className="space-y-3 text-xs leading-relaxed">
      <p className="text-fg">{blurb}</p>
      {rel && <p className="text-muted">Law: {rel}</p>}
      <ul className="space-y-1 font-mono text-2xs">
        {ports.map((p) => (
          <li key={p.name}>
            <span className="text-faint">{p.dir}</span> <span className="text-fg">{p.name}</span>
          </li>
        ))}
        {!ports.length && <li className="text-danger">No ports parsed.</li>}
      </ul>
    </div>
  );
}

function Rtl({ report }: { report: FlowReport }) {
  return (
    <div className="space-y-2 text-xs leading-relaxed text-muted">
      <p>The editor on the left is the RTL. This list is what the parser actually elaborated.</p>
      {report.modules.map((m) => (
        <p key={m.name} className="font-mono text-2xs text-fg">
          module {m.name} — {m.ports.length} ports
        </p>
      ))}
      {!report.ok && <p className="text-danger">{report.lints[0]?.text}</p>}
    </div>
  );
}

function Lint({ report, simErrors }: { report: FlowReport; simErrors: number }) {
  return (
    <ul className="space-y-2">
      {simErrors > 0 && <li className="text-xs text-danger">Elaborate reported {simErrors} error{simErrors === 1 ? "" : "s"}.</li>}
      {report.lints.map((l, i) => (
        <li key={i} className={cn("text-xs leading-relaxed", l.level === "error" ? "text-danger" : l.level === "warn" ? "text-warn" : "text-muted")}>
          <span className="font-mono text-2xs">{l.level} :{l.line}</span> {l.text}
        </li>
      ))}
    </ul>
  );
}

function Sdc({ text }: { text: string }) {
  return <pre className="whitespace-pre-wrap font-mono text-2xs leading-relaxed text-fg">{text}</pre>;
}

function Synth({ report, picked, onPick }: { report: FlowReport; picked?: FlowCell; onPick: (id: string) => void }) {
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        Each assign becomes a gate cloud. Each clocked always becomes a flip-flop. This is the shape Yosys would start from. It is not a liberty mapping.
      </p>
      <ul className="space-y-1">
        {report.cells.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onPick(c.id)}
              className={cn(
                "w-full rounded-sm border px-2 py-1.5 text-left font-mono text-2xs",
                picked?.id === c.id ? "border-accent text-fg" : "border-border text-muted",
              )}
            >
              <span className="text-faint">{c.kind}</span> {c.name} = {c.expr}
            </button>
          </li>
        ))}
        {!report.cells.length && <li className="text-xs text-muted">Nothing to map until the RTL parses.</li>}
      </ul>
    </div>
  );
}

function PlaceRoute({ report, picked, onPick }: { report: FlowReport; picked?: FlowCell; onPick: (id: string) => void }) {
  const cells = report.cells.slice(0, 16);
  return (
    <div className="flex h-full min-h-40 flex-col gap-2">
      <p className="text-xs leading-relaxed text-muted">
        Floorplan is the box. Placement is the cells. Routes are straight teaching wires, not a maze router. Click a cell.
      </p>
      <svg viewBox="0 0 100 70" className="w-full flex-1" role="img" aria-label="Placement and routing sketch">
        <rect x="1" y="1" width="98" height="68" className="fill-surface stroke-border" strokeWidth="0.4" />
        {cells.map((c, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 8 + col * 22;
          const y = 8 + row * 16;
          const x2 = 8 + ((i + 1) % 4) * 22;
          const y2 = 8 + Math.floor((i + 1) / 4) * 16;
          return (
            <g key={c.id} onClick={() => onPick(c.id)} className="cursor-pointer">
              {i < cells.length - 1 && (
                <line x1={x + 8} y1={y + 5} x2={x2 + 8} y2={y2 + 5} className="stroke-metal" strokeWidth="0.4" />
              )}
              <rect x={x} y={y} width="18" height="12" rx="0.6" className={KIND[c.kind]} strokeWidth="0.4" />
              <text x={x + 1} y={y + 5} className="fill-fg" style={{ fontSize: 2.4, fontFamily: "IBM Plex Mono, monospace" }}>
                {c.name.slice(0, 12)}
              </text>
            </g>
          );
        })}
      </svg>
      {picked && (
        <p className="font-mono text-2xs text-muted">
          {picked.kind} {picked.name}: {picked.expr}
        </p>
      )}
    </div>
  );
}

function Gds({ report, top }: { report: FlowReport; top: string }) {
  const text = gdsSketch(report, top);
  const cells = report.cells.slice(0, 16);
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        Colored blocks stand in for metal. A foundry GDS is a binary file checked by Magic and KLayout. This download is a text sketch of the same cells.
      </p>
      <svg viewBox="0 0 100 70" className="w-full" role="img" aria-label="GDS sketch">
        <rect x="2" y="2" width="96" height="66" className="fill-[#07110d] stroke-phosphor/40" strokeWidth="0.5" />
        {cells.map((c, i) => {
          const x = 8 + (i % 4) * 22;
          const y = 8 + Math.floor(i / 4) * 16;
          return <rect key={c.id} x={x} y={y} width="16" height="10" className={i % 2 ? "fill-warn/70" : "fill-phosphor/70"} />;
        })}
      </svg>
      <button
        type="button"
        onClick={() => download(`${top || "dut"}-sketch.gds.txt`, text)}
        className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-fg hover:bg-elevated"
      >
        Download sketch
      </button>
    </div>
  );
}
