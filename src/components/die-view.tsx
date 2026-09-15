import { useMemo } from "react";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const KIND_STROKE: Record<string, string> = {
  core: "stroke-accent",
  mem: "stroke-phosphor/70",
  io: "stroke-warn/70",
  alu: "stroke-accent",
  bus: "stroke-metal",
  clk: "stroke-line",
};

export function DieView() {
  const example = useLab((s) => s.example);
  const snap = useLab((s) => s.snap);
  const probes = useLab((s) => s.probes);
  const toggleProbe = useLab((s) => s.toggleProbe);

  const nets = useMemo(() => {
    const m = new Map<string, { hex: string; bin: string; width: number }>();
    if (snap) {
      for (const n of snap.nets) m.set(n.name, n);
    }
    return m;
  }, [snap]);

  const { blocks, links } = example.die;
  const byId = useMemo(() => Object.fromEntries(blocks.map((b) => [b.id, b])), [blocks]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-border px-3">
        <span className="font-mono text-[11px] tracking-wide text-muted uppercase">Silicon die</span>
        <span className="font-mono text-[10px] text-faint">{example.top}</span>
      </div>
      <div className="relative min-h-0 flex-1 p-3">
        <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="SoC floorplan">
          <rect x="1" y="1" width="98" height="98" className="fill-surface stroke-border" strokeWidth="0.4" rx="1.2" />
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={`pt${i}`} x={4 + i * 6.6} y="2.2" width="2.4" height="2.2" className="fill-pad" rx="0.2" />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={`pb${i}`} x={4 + i * 6.6} y="95.6" width="2.4" height="2.2" className="fill-pad" rx="0.2" />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={`pl${i}`} x="2.2" y={10 + i * 8} width="2.2" height="2.4" className="fill-pad" rx="0.2" />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={`pr${i}`} x="95.6" y={10 + i * 8} width="2.2" height="2.4" className="fill-pad" rx="0.2" />
          ))}

          {links.map((l) => {
            const a = byId[l.from];
            const b = byId[l.to];
            if (!a || !b) return null;
            const x1 = a.x + a.w / 2;
            const y1 = a.y + a.h / 2;
            const x2 = b.x + b.w / 2;
            const y2 = b.y + b.h / 2;
            return (
              <line
                key={`${l.from}-${l.to}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="stroke-metal"
                strokeWidth="0.45"
                strokeLinecap="square"
              />
            );
          })}

          {blocks.map((b) => (
            <g key={b.id}>
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx="0.8"
                className={cn("fill-elevated", KIND_STROKE[b.kind] ?? "stroke-line")}
                strokeWidth="0.45"
              />
              <text
                x={b.x + 1.6}
                y={b.y + 4.2}
                className="fill-fg"
                style={{ fontSize: 3.3, fontFamily: "IBM Plex Sans, sans-serif", fontWeight: 500 }}
              >
                {b.label}
              </text>
              {b.sub && (
                <text
                  x={b.x + 1.6}
                  y={b.y + 7.4}
                  className="fill-muted"
                  style={{ fontSize: 2.2, fontFamily: "IBM Plex Mono, monospace" }}
                >
                  {b.sub}
                </text>
              )}
              {b.nets.map((n, i) => {
                const val = nets.get(n.net);
                const on = probes.includes(n.net);
                return (
                  <g
                    key={n.net}
                    className="cursor-pointer"
                    onClick={() => toggleProbe(n.net)}
                  >
                    <rect
                      x={b.x + 1.4}
                      y={b.y + 9.6 + i * 5.4}
                      width={b.w - 2.8}
                      height="4.6"
                      rx="0.4"
                      className={on ? "fill-accent/15" : "fill-bg/60"}
                    />
                    <text
                      x={b.x + 2.4}
                      y={b.y + 12.8 + i * 5.4}
                      className={on ? "fill-phosphor" : "fill-muted"}
                      style={{ fontSize: 2.6, fontFamily: "IBM Plex Mono, monospace" }}
                    >
                      {n.label}
                    </text>
                    <text
                      x={b.x + b.w - 2.4}
                      y={b.y + 12.8 + i * 5.4}
                      textAnchor="end"
                      className="fill-fg"
                      style={{ fontSize: 2.6, fontFamily: "IBM Plex Mono, monospace" }}
                    >
                      {val ? val.hex : "—"}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
