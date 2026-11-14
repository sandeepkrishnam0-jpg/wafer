import { useMemo, useState } from "react";
import type { PdGate, Physical } from "@/lib/pd/physical";
import { cn } from "@/lib/utils";

const LAYERS = [
  { id: "row", label: "Rows", swatch: "#163028" },
  { id: "cell", label: "Cells", swatch: "#3dd68c" },
  { id: "h", label: "Metal H", swatch: "#e6a23c" },
  { id: "v", label: "Metal V", swatch: "#7eb6ff" },
  { id: "pin", label: "Pins", swatch: "#f2efe4" },
] as const;

type LayerId = (typeof LAYERS)[number]["id"];

function worstOf(pd: Physical) {
  if (!pd.slacks.length) return null;
  return pd.slacks.reduce((a, b) => (a.slack <= b.slack ? a : b));
}

function pinOf(gate: PdGate, pd: Physical) {
  return pd.slacks.find((s) => s.pin === gate.y || s.pin === `${gate.y}.D`) ?? null;
}

/** Teaching die. Original drawing of this design's cells and routes. Not a foundry viewer. */
export function LayerDie({ pd }: { pd: Physical }) {
  const [on, setOn] = useState<Record<LayerId, boolean>>({ row: true, cell: true, h: true, v: true, pin: true });
  const [zoom, setZoom] = useState(1);
  const [gateId, setGateId] = useState<string | null>(null);
  const [net, setNet] = useState<string | null>(null);
  const [kindOn, setKindOn] = useState<string | null>(null);

  const gridW = Math.max(pd.gridW, ...pd.gates.map((g) => g.col + 2), 6);
  const gridH = Math.max(pd.gridH, ...pd.gates.map((g) => g.row + 2), 6);
  const driven = useMemo(() => new Set(pd.gates.map((g) => g.y)), [pd.gates]);
  const worst = worstOf(pd);
  const late = worst && worst.slack < -0.05 ? worst.pin.replace(/\.D$/, "") : "";
  const selected = pd.gates.find((g) => g.id === gateId) ?? null;
  const counts = new Map<string, number>();
  for (const g of pd.gates) counts.set(g.kind, (counts.get(g.kind) ?? 0) + 1);

  const pins = pd.routes.filter((r) => r.ok && r.points.length && !driven.has(r.net) && !r.net.startsWith("nd"));

  function pickGate(id: string) {
    setGateId((cur) => (cur === id ? null : id));
    setNet(null);
  }

  function pickNet(name: string) {
    setNet((cur) => (cur === name ? null : name));
    setGateId(null);
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {LAYERS.map((layer) => (
          <button
            key={layer.id}
            type="button"
            aria-pressed={on[layer.id]}
            onClick={() => setOn((cur) => ({ ...cur, [layer.id]: !cur[layer.id] }))}
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-sm border px-3 text-xs",
              on[layer.id] ? "border-border bg-elevated text-fg" : "border-border text-faint",
            )}
          >
            <span className="size-2.5 shrink-0 rounded-sm" style={{ background: layer.swatch }} />
            {layer.label}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button type="button" className="h-11 rounded-sm border border-border px-3 text-xs text-fg" onClick={() => setZoom((z) => Math.min(3, Math.round((z + 0.5) * 10) / 10))}>
          Larger
        </button>
        <button type="button" className="h-11 rounded-sm border border-border px-3 text-xs text-fg" onClick={() => setZoom((z) => Math.max(1, Math.round((z - 0.5) * 10) / 10))}>
          Smaller
        </button>
        <button type="button" className="h-11 rounded-sm border border-border px-3 text-xs text-muted" onClick={() => { setZoom(1); setGateId(null); setNet(null); setKindOn(null); }}>
          Fit
        </button>
      </div>
      <div className="overflow-auto border border-border bg-[#07110d]">
        <svg
          viewBox={`-1.5 -1.5 ${gridW + 3} ${gridH + 3}`}
          className="bg-[#07110d]"
          style={{ width: `${Math.round(zoom * 100)}%`, minHeight: 220 }}
          role="img"
          aria-label="Die rows, cells, metal, and pins"
        >
          <rect x="0" y="0" width={gridW} height={gridH} fill="#0b1612" stroke="#2a3a32" strokeWidth="0.06" />
          {on.row &&
            Array.from({ length: Math.ceil(gridH) }, (_, row) => (
              <rect key={row} x="0" y={row} width={gridW} height="0.92" fill={row % 2 ? "#10241c" : "#0c1c16"} />
            ))}
          {on.cell &&
            pd.gates.map((g) => {
              const dim = (kindOn && g.kind !== kindOn) || (net && g.a !== net && g.b !== net && g.c !== net && g.y !== net);
              const hot = g.id === gateId || g.y === late || g.y.startsWith(`${late}[`);
              return (
                <rect
                  key={g.id}
                  x={g.col + 0.15}
                  y={g.row + 0.12}
                  width="1.15"
                  height="0.72"
                  fill={hot && late ? "#e85d4c" : g.kind === "DFF" ? "#7dffc3" : "#3dd68c"}
                  opacity={dim ? 0.2 : 0.95}
                  stroke={g.id === gateId ? "#f2efe4" : "none"}
                  strokeWidth="0.06"
                  onClick={() => pickGate(g.id)}
                />
              );
            })}
          {pd.routes.map((r) => {
            if (!r.ok || r.points.length < 2) return null;
            const dim = net && net !== r.net;
            return r.points.slice(1).map((b, i) => {
              const a = r.points[i]!;
              const horizontal = a.y === b.y;
              if (horizontal && !on.h) return null;
              if (!horizontal && !on.v) return null;
              return (
                <line
                  key={`${r.net}-${i}`}
                  x1={a.x + 0.5}
                  y1={a.y + 0.5}
                  x2={b.x + 0.5}
                  y2={b.y + 0.5}
                  stroke={net === r.net ? "#f2efe4" : horizontal ? "#e6a23c" : "#7eb6ff"}
                  strokeWidth={net === r.net ? 0.22 : 0.12}
                  opacity={dim ? 0.15 : 0.9}
                  onClick={() => pickNet(r.net)}
                />
              );
            });
          })}
          {on.pin &&
            pins.map((r) => {
              const p = r.points[0]!;
              const left = p.x <= gridW / 2;
              return (
                <g key={`pin-${r.net}`} onClick={() => pickNet(r.net)}>
                  <rect x={left ? -0.7 : gridW - 0.15} y={p.y + 0.25} width="0.7" height="0.28" fill="#f2efe4" />
                  <text x={left ? -0.75 : gridW + 0.6} y={p.y + 0.48} fill="#d9d3c5" fontSize="0.38" textAnchor={left ? "end" : "start"}>
                    {r.net.length > 10 ? r.net.slice(0, 10) : r.net}
                  </text>
                </g>
              );
            })}
        </svg>
      </div>
      <p className={cn("text-xs leading-relaxed", late ? "text-danger" : "text-muted")}>
        {selected
          ? `${selected.kind} ${selected.id} drives ${selected.y}${selected.a ? ` from ${selected.a}` : ""}${selected.b ? `, ${selected.b}` : ""}. ${pinOf(selected, pd) ? `Slack ${pinOf(selected, pd)!.slack.toFixed(1)} ns.` : "No timing pin on this cell."}`
          : net
            ? `Net ${net}. ${pd.routes.find((r) => r.net === net)?.ok ? "It has its own track." : "It did not route."}`
            : late
              ? `Late pin ${worst!.pin}. Slack ${worst!.slack.toFixed(1)} ns. The red cells are that endpoint. Tap a green cell or a wire.`
              : `${pd.top}: ${pd.gates.length} cells, ${pd.routes.filter((r) => r.ok).length} routed nets. Tap a cell or a wire.`}
      </p>
      <div className="flex flex-wrap gap-2">
        {[...counts.entries()].map(([kind, n]) => (
          <button
            key={kind}
            type="button"
            aria-pressed={kindOn === kind}
            onClick={() => setKindOn((cur) => (cur === kind ? null : kind))}
            className={cn("h-11 rounded-sm border px-3 font-mono text-2xs", kindOn === kind ? "border-phosphor text-fg" : "border-border text-muted")}
          >
            {kind} {n}
          </button>
        ))}
      </div>
    </div>
  );
}
