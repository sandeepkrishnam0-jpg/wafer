import { useMemo } from "react";
import { analyzeFlow, gdsSketch, type FlowReport } from "@/lib/flow/analyze";
import { compilePhysical, type Physical, type SlackRow } from "@/lib/pd/physical";
import { mhzOf } from "@/lib/pd/clock";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";
import { LayerDie } from "@/components/layer-die";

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
  const clockNs = useLab((s) => s.clockNs);
  const setClockNs = useLab((s) => s.setClockNs);
  const report = useMemo(() => analyzeFlow(source), [source]);
  const pd = useMemo(() => compilePhysical(source, example.top, clockNs), [source, example.top, clockNs]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <span className="font-mono text-2xs tracking-wide text-muted uppercase">{titleOf(stage)}</span>
        <span className="truncate font-mono text-2xs text-faint">Teaching gates and a maze route. Timing uses a simple delay, not a foundry kit.</span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 scrollbar-thin">
        {stage === "spec" && <Spec report={report} rel={example.contract?.rel} blurb={example.blurb} />}
        {stage === "rtl" && <Rtl report={report} />}
        {stage === "lint" && <Lint report={report} simErrors={errors.length} />}
        {stage === "sdc" && <Sdc text={report.sdc} period={clockNs} wns={pd.wns} slacks={pd.slacks} onPeriod={setClockNs} />}
        {stage === "synth" && <Synth pd={pd} />}
        {stage === "pnr" && <PlaceRoute pd={pd} onPeriod={setClockNs} />}
        {stage === "gds" && <Gds pd={pd} report={report} top={example.top} onPeriod={setClockNs} />}
        {stage === "sim" && (
          <p className="text-xs leading-relaxed text-muted">
            Simulation is the die and the waves. Time is {snap?.time ?? 0} ns, cycle {snap?.cycle ?? 0}. Click a wave to
            move through time. Step advances one clock. Run advances 64 clocks. Both step the event queue.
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
      {rel && <p className="text-muted">The relation this block must keep: {rel}</p>}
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
      <p>The editor on the left is the register-transfer code. This list is what the parser actually built.</p>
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

function ClockFix({ period, wns, onPeriod }: { period: number; wns: number; onPeriod: (n: number) => void }) {
  const late = wns < -0.05;
  const need = Math.max(4, Math.ceil(period - wns));
  return (
    <div className="space-y-2">
      <p className={late ? "text-sm leading-relaxed text-danger" : "text-sm leading-relaxed text-phosphor"}>
        {late
          ? `Clock error. The slowest path misses this period by ${(-wns).toFixed(1)} ns. Worst negative slack is ${wns.toFixed(1)} ns.`
          : `This clock closes. Worst slack is ${wns.toFixed(1)} ns inside a ${period} ns period.`}
      </p>
      {late && (
        <p className="text-xs leading-relaxed text-muted">
          Fix it one of two ways. Move the period to at least {need} ns, or edit the Verilog and delete logic from the long path, then Elaborate again.
        </p>
      )}
      <label className="block">
        <span className="mb-1 flex items-baseline justify-between text-xs text-muted">
          <span>Clock period</span>
          <span className="font-mono text-fg">
            {period} ns · {mhzOf(period)} MHz
          </span>
        </span>
        <input
          type="range"
          min={4}
          max={40}
          step={1}
          value={period}
          onChange={(e) => onPeriod(Number(e.target.value))}
          className="h-11 w-full accent-phosphor"
          aria-label="Clock period in nanoseconds"
        />
      </label>
    </div>
  );
}

function SlackChart({ slacks }: { slacks: SlackRow[] }) {
  const rows = [...slacks].sort((a, b) => a.slack - b.slack).slice(0, 8);
  const span = Math.max(1, ...rows.map((r) => Math.abs(r.slack)));
  if (!rows.length) return <p className="text-xs text-muted">No timing pin yet. Elaborate a clocked assign or an output.</p>;
  return (
    <div className="space-y-1.5">
      <p className="text-xs text-muted">Slack graph. A red bar misses the clock. The number is slack in nanoseconds.</p>
      {rows.map((r) => (
        <div key={r.pin} className="flex items-center gap-2">
          <span className="w-20 shrink-0 truncate font-mono text-2xs text-muted">{r.pin}</span>
          <div className="h-2 min-w-0 flex-1 bg-surface">
            <div
              className="h-2"
              style={{
                width: `${Math.max(6, (Math.abs(r.slack) / span) * 100)}%`,
                background: r.slack < 0 ? "#e85d4c" : "#3dd68c",
              }}
            />
          </div>
          <span className={cn("w-12 shrink-0 text-right font-mono text-2xs", r.slack < 0 ? "text-danger" : "text-phosphor")}>{r.slack.toFixed(1)}</span>
        </div>
      ))}
    </div>
  );
}

function Sdc({ text, period, wns, slacks, onPeriod }: { text: string; period: number; wns: number; slacks: SlackRow[]; onPeriod: (n: number) => void }) {
  const shown = text.replace(/-period [\d.]+/, `-period ${period.toFixed(1)}`);
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        SDC means Synopsys Design Constraints. This file names the clock period. It is a teaching constraint, not a foundry file. The slider is the period the timing check uses.
      </p>
      <ClockFix period={period} wns={wns} onPeriod={onPeriod} />
      <SlackChart slacks={slacks} />
      <pre className="whitespace-pre-wrap font-mono text-2xs leading-relaxed text-fg">{shown}</pre>
    </div>
  );
}

function Synth({ pd }: { pd: Physical }) {
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        {pd.gates.length
          ? "A continuous assign of a small Boolean expression becomes an inverter (INV), a two-input AND, OR, or XOR, or a multiplexer (MUX). A simple clocked update, such as q <= d on the rising clock, becomes a D flip-flop (DFF). A case statement, a memory, or a wide operator such as a multi-bit add does not become a pile of those gates. It stays one block, or it is listed as unmapped. These gates are from the Verilog in the editor, not from a stand-in design."
          : `This Verilog did not become gates (${pd.note}). Write an assign such as y = a & b, or a clocked q <= d, then Elaborate.`}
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

function PlaceRoute({ pd, onPeriod }: { pd: Physical; onPeriod: (n: number) => void }) {
  const routed = pd.routes.filter((r) => r.ok).length;
  return (
    <div className="flex h-full min-h-40 flex-col gap-2">
      <p className="text-xs leading-relaxed text-muted">
        Each cell sits on a grid, and each net keeps its own track. Slack is a unit gate delay plus a short wire, checked against the clock period you set. Worst negative slack (WNS) is {pd.wns} ns. Hold slack is {pd.holdWns} ns. The period is {pd.period} ns. A negative worst slack means the path is late. This is not a foundry route.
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
      <ClockFix period={pd.period} wns={pd.wns} onPeriod={onPeriod} />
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

function Gds({ pd, report, top, onPeriod }: { pd: Physical; report: FlowReport; top: string; onPeriod: (n: number) => void }) {
  const text = gdsSketch(report, top);
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        Cells sit in rows. Amber is horizontal metal, blue is vertical metal, and pin names sit on the rim of the nets that enter the die. Tap a cell, a wire, or a gate-count button. A red cell is the late timing pin. Larger and Smaller zoom the same picture. The download is a GDSII stream of these rectangles. It is not a foundry layout, and it is not signed off while the slack above is negative.
      </p>
      <ClockFix period={pd.period} wns={pd.wns} onPeriod={onPeriod} />
      <LayerDie pd={pd} />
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
