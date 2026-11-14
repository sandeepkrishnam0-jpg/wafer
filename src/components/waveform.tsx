import { useMemo, useState, type MouseEvent } from "react";
import { useLab } from "@/lib/lab-store";
import { mhzOf } from "@/lib/pd/clock";
import type { Wave } from "@/lib/verilog";

const ROW = 28;
const LABEL_W = 104;

function risingEdges(waves: Wave[]): number[] {
  const clk = waves.find((w) => w.name === "clk" || w.name.endsWith("_clk"));
  if (!clk || clk.width !== 1) return [];
  const edges: number[] = [];
  for (let i = 1; i < clk.samples.length; i++) {
    const prev = clk.samples[i - 1]!;
    const cur = clk.samples[i]!;
    if (prev.bit === 0 && cur.bit === 1) edges.push(cur.t);
  }
  return edges;
}

function tMaxOf(waves: Wave[], time: number): number {
  let tMax = Math.max(10, time);
  for (const w of waves) {
    const last = w.samples[w.samples.length - 1];
    if (last) tMax = Math.max(tMax, last.t);
  }
  return tMax;
}

export function Waveform() {
  const snap = useLab((s) => s.snap);
  const clockNs = useLab((s) => s.clockNs);
  const [cursor, setCursor] = useState<number | null>(null);
  const waves = snap?.waves ?? [];
  const tMax = tMaxOf(waves, snap?.time ?? 0);
  const width = 920;
  const plotW = width - LABEL_W - 12;
  const height = Math.max(waves.length * ROW + 20, 72);
  const xAt = (t: number) => LABEL_W + (t / tMax) * plotW;

  const ticks = useMemo(() => {
    const n = 8;
    return Array.from({ length: n + 1 }, (_, i) => Math.round((tMax / n) * i));
  }, [tMax]);
  const edges = useMemo(() => risingEdges(waves), [waves]);

  function onClick(e: MouseEvent<SVGSVGElement>) {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const t = Math.max(0, Math.round(((x - LABEL_W) / plotW) * tMax));
    setCursor(t);
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-border px-3">
        <span className="font-mono text-2xs tracking-wide text-muted uppercase">Waves</span>
        <span className="min-w-0 truncate text-right font-mono text-2xs tabular-nums text-faint">
          {snap ? `${snap.time} ns · ${waves.length} nets` : "no dump"}
          {` · SDC ${clockNs} ns (${mhzOf(clockNs)} MHz)`}
          {edges.length ? ` · ${edges.length} rising` : ""}
          {cursor !== null ? ` · cursor ${cursor}` : ""}
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-auto scrollbar-thin">
        {waves.length === 0 ? (
          <p className="px-4 py-6 text-sm text-muted">Probe nets on the die or in the inspector to dump waves.</p>
        ) : (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="block w-full cursor-crosshair"
            style={{ minHeight: height }}
            onClick={onClick}
            role="img"
            aria-label="Timing diagram"
          >
            {ticks.map((t) => (
              <g key={t}>
                <line
                  x1={xAt(t)}
                  x2={xAt(t)}
                  y1={0}
                  y2={height - 16}
                  className="stroke-border"
                  strokeWidth="1"
                />
                <text
                  x={xAt(t) + 3}
                  y={height - 4}
                  className="fill-faint"
                  style={{ fontSize: 10, fontFamily: "IBM Plex Mono, monospace" }}
                >
                  {t}
                </text>
              </g>
            ))}
            <line x1={LABEL_W} x2={LABEL_W} y1={0} y2={height - 16} className="stroke-border" strokeWidth="1" />
            {edges.map((t) => (
              <line
                key={`edge-${t}`}
                x1={xAt(t)}
                x2={xAt(t)}
                y1={0}
                y2={height - 16}
                className="stroke-warn"
                strokeWidth="1"
                strokeDasharray="2 4"
                opacity="0.7"
              />
            ))}

            {waves.map((w, row) => {
              const y0 = row * ROW;
              const yHi = y0 + 6;
              const yLo = y0 + ROW - 6;
              const yMid = y0 + ROW / 2;
              const last = w.samples[w.samples.length - 1];
              return (
                <g key={w.name}>
                  <text
                    x={8}
                    y={yMid + 4}
                    className="fill-muted"
                    style={{ fontSize: 11, fontFamily: "IBM Plex Mono, monospace" }}
                  >
                    {w.name.length > 14 ? w.name.slice(0, 13) + "…" : w.name}
                  </text>
                  <line x1={0} x2={width} y1={y0 + ROW} y2={y0 + ROW} className="stroke-border" strokeWidth="1" />
                  {w.width === 1
                    ? w.samples.map((s, i) => {
                        const nextT = w.samples[i + 1]?.t ?? tMax;
                        const y = s.bit === 1 ? yHi : s.bit === 0 ? yLo : yMid;
                        const py =
                          i === 0
                            ? y
                            : w.samples[i - 1]!.bit === 1
                              ? yHi
                              : w.samples[i - 1]!.bit === 0
                                ? yLo
                                : yMid;
                        return (
                          <polyline
                            key={i}
                            fill="none"
                            className="stroke-phosphor"
                            strokeWidth="1.5"
                            points={`${xAt(s.t)},${py} ${xAt(s.t)},${y} ${xAt(nextT)},${y}`}
                          />
                        );
                      })
                    : w.samples.map((s, i) => {
                        const nextT = w.samples[i + 1]?.t ?? tMax;
                        const x1 = xAt(s.t);
                        const rw = Math.max(2, xAt(nextT) - x1);
                        return (
                          <g key={i}>
                            <rect
                              x={x1}
                              y={yHi}
                              width={rw}
                              height={yLo - yHi}
                              className="fill-phosphor/10 stroke-phosphor"
                              strokeWidth="1"
                            />
                            {rw > 36 && (
                              <text
                                x={x1 + 4}
                                y={yMid + 4}
                                className="fill-fg"
                                style={{ fontSize: 10, fontFamily: "IBM Plex Mono, monospace" }}
                              >
                                {s.hex}
                              </text>
                            )}
                          </g>
                        );
                      })}
                  {(() => {
                    const shown =
                      cursor === null
                        ? last
                        : [...w.samples].reverse().find((s) => s.t <= cursor) ?? w.samples[0];
                    return shown ? (
                      <text
                        x={width - 8}
                        y={yMid + 4}
                        textAnchor="end"
                        className="fill-phosphor"
                        style={{ fontSize: 10, fontFamily: "IBM Plex Mono, monospace" }}
                      >
                        {w.width === 1 ? String(shown.bit) : shown.hex}
                      </text>
                    ) : null;
                  })()}
                </g>
              );
            })}

            {cursor !== null && (
              <g>
                <line
                  x1={xAt(cursor)}
                  x2={xAt(cursor)}
                  y1={0}
                  y2={height - 16}
                  className="stroke-warn"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={xAt(cursor) + 4}
                  y={12}
                  className="fill-warn"
                  style={{ fontSize: 10, fontFamily: "IBM Plex Mono, monospace" }}
                >
                  t={cursor}
                </text>
              </g>
            )}
          </svg>
        )}
      </div>
    </div>
  );
}
