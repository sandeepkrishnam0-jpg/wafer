import { useMemo } from "react";
import { analyzeFlow, gdsSketch, type FlowReport } from "@/lib/flow/analyze";
import { ADDER_RTL, compilePhysical, type Physical } from "@/lib/pd/physical";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

function downloadBytes(name: string, bytes: Uint8Array) {
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  const blob = new Blob([copy]);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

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
  const mapped = useMemo(() => compilePhysical(source, example.top), [source, example.top]);
  const adder = useMemo(() => compilePhysical(ADDER_RTL, "adder4"), []);
  const pd = mapped.gates.length ? mapped : adder;
  const showingAdder = pd === adder && mapped.gates.length === 0;

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <span className="font-mono text-2xs tracking-wide text-muted uppercase">{titleOf(stage)}</span>
        <span className="truncate font-mono text-2xs text-faint">gates, maze route, unit-delay STA · not a PDK</span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 scrollbar-thin">
        {stage === "spec" && <Spec report={report} rel={example.contract?.rel} blurb={example.blurb} />}
        {stage === "rtl" && <Rtl report={report} />}
        {stage === "lint" && <Lint report={report} simErrors={errors.length} />}
        {stage === "sdc" && <Sdc text={report.sdc} />}
        {stage === "synth" && <Synth pd={pd} showingAdder={showingAdder} note={mapped.note} />}
        {stage === "pnr" && <PlaceRoute pd={pd} showingAdder={showingAdder} />}
        {stage === "gds" && <Gds pd={pd} showingAdder={showingAdder} report={report} top={example.top} />}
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

function Synth({ pd, showingAdder, note }: { pd: Physical; showingAdder: boolean; note: string }) {
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        {showingAdder
          ? `This RTL did not lower (${note}). Showing a 4-bit adder instead: each bit is XOR and majority, the same ripple a synthesis tool starts from.`
          : "Assign and a simple clocked assign become INV, AND, OR, XOR, MUX, and DFF. A case statement, a memory, or a wide operator stays unmapped."}
      </p>
      <p className="font-mono text-2xs text-fg">{pd.note}</p>
      <ul className="space-y-1">
        {pd.gates.map((g) => (
          <li key={g.id} className="font-mono text-2xs text-muted">
            {g.kind} {g.y} ← {g.a}
            {g.b ? ` ${g.b}` : ""}
            {g.c ? ` ${g.c}` : ""}
          </li>
        ))}
      </ul>
      {pd.unmapped.slice(0, 4).map((u) => (
        <p key={u} className="text-2xs text-warn">
          {u}
        </p>
      ))}
      <button type="button" onClick={() => download(`${pd.top}-gates.v`, pd.netlist)} className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-fg hover:bg-elevated">
        Download netlist
      </button>
    </div>
  );
}

function PlaceRoute({ pd, showingAdder }: { pd: Physical; showingAdder: boolean }) {
  const routed = pd.routes.filter((r) => r.ok).length;
  return (
    <div className="flex h-full min-h-40 flex-col gap-2">
      <p className="text-xs leading-relaxed text-muted">
        {showingAdder ? "Adder demo. " : ""}
        Cells sit in a grid. Wires are Lee's maze on that grid. Slack uses a unit delay plus the wire. WNS {pd.wns} ns, hold {pd.holdWns} ns, period {pd.period} ns.
      </p>
      <svg viewBox={`-1 -1 ${Math.max(pd.gridW, 4) + 2} ${Math.max(pd.gridH, 4) + 2}`} className="h-52 w-full bg-surface" role="img" aria-label="Placed cells and maze routes">
        <rect x="0" y="0" width={pd.gridW} height={pd.gridH} className="fill-surface" />
        {pd.routes.map((r, i) =>
          r.ok ? (
            <polyline
              key={`${r.net}-${i}`}
              points={r.points.map((p) => `${p.x + 0.5},${p.y + 0.5}`).join(" ")}
              fill="none"
              className="stroke-metal"
              strokeWidth="0.35"
            />
          ) : null,
        )}
        {pd.gates.map((g) => (
          <g key={g.id}>
            <rect x={g.col} y={g.row} width="1.4" height="1.4" className={g.kind === "DFF" ? "fill-phosphor" : "fill-accent"} />
          </g>
        ))}
      </svg>
      <p className="font-mono text-2xs text-muted">
        {routed}/{pd.routes.length} nets routed
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => download(`${pd.top}-placed.def`, pd.defPlaced)} className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-fg hover:bg-elevated">
          Placed DEF
        </button>
        <button type="button" onClick={() => download(`${pd.top}-routed.def`, pd.defRouted)} className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-fg hover:bg-elevated">
          Routed DEF
        </button>
        <button type="button" onClick={() => download(`${pd.top}-timing.txt`, pd.timing)} className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-fg hover:bg-elevated">
          Timing report
        </button>
      </div>
    </div>
  );
}

function Gds({ pd, showingAdder, report, top }: { pd: Physical; showingAdder: boolean; report: FlowReport; top: string }) {
  const text = gdsSketch(report, top);
  const maxX = pd.polys.reduce((m, p) => Math.max(m, p.x + p.w), 10);
  const maxY = pd.polys.reduce((m, p) => Math.max(m, p.y + p.h), 10);
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        {showingAdder ? "Adder demo. " : ""}
        Green is the cell. Amber is horizontal metal, blue is vertical. The download is a real GDSII stream of those rectangles, small enough to open in KLayout. It is not SKY130 and it will not pass DRC.
      </p>
      <svg viewBox={`0 0 ${maxX + 4} ${maxY + 4}`} className="h-52 w-full bg-[#07110d]" role="img" aria-label="GDS polygons">
        {pd.polys.map((p, i) => (
          <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill={p.layer === 1 ? "#3dd68c" : p.layer === 2 ? "#e6a23c" : "#7eb6ff"} opacity="0.9" />
        ))}
      </svg>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => downloadBytes(`${pd.top}.gds`, pd.gds)} className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-fg hover:bg-elevated">
          Download GDSII
        </button>
        <button type="button" onClick={() => download(`${top || "dut"}-sketch.gds.txt`, text)} className="h-9 rounded-sm border border-border px-3 font-mono text-2xs text-muted hover:bg-elevated">
          Text sketch
        </button>
      </div>
    </div>
  );
}
