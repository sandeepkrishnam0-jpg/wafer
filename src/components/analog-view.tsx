import { useMemo, useState } from "react";
import { Download, FolderDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { analogNotebookPdf, readingsFromKnobs, signoffZip } from "@/lib/analog/pack";
import { LEVELS, levelById, type Level, type Readout, type SymbolKind } from "@/lib/analog/levels";
import { GLOSSARY } from "@/lib/glossary";
import { readAnalog, writeAnalog, type AnalogSave } from "@/lib/analog/progress";
import { saveFile } from "@/lib/analog/save-file";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

function Curve({ level, knobs }: { level: Level; knobs: Record<string, number> }) {
  const pts = level.curve(knobs);
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const w = 280;
  const h = 88;
  const pad = 8;
  const sx = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (w - pad * 2);
  const sy = (y: number) => h - pad - ((y - minY) / (maxY - minY || 1)) * (h - pad * 2);
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
  const here = level.eval(knobs).metrics[2] ?? level.eval(knobs).metrics[0];
  return (
    <figure className="rounded-md border border-border bg-bg p-2">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full text-phosphor" role="img" aria-label={`${level.axis.y} against ${level.axis.x}`}>
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <figcaption className="flex justify-between font-mono text-2xs text-faint">
        <span>{level.axis.x}</span>
        <span>
          {level.axis.y}
          {here ? ` · ${here.value}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}

function DeviceGlyph({ kind }: { kind: SymbolKind }) {
  const stroke = "currentColor";
  if (kind === "diode") {
    return (
      <g stroke={stroke} fill="none">
        <line x1="8" y1="40" x2="36" y2="40" />
        <polygon points="36,24 60,40 36,56" />
        <line x1="60" y1="24" x2="60" y2="56" />
        <line x1="60" y1="40" x2="88" y2="40" />
      </g>
    );
  }
  if (kind === "resistor") {
    return (
      <g stroke={stroke} fill="none">
        <line x1="8" y1="40" x2="24" y2="40" />
        <polyline points="24,40 30,28 38,52 46,28 54,52 62,28 70,40" />
        <line x1="70" y1="40" x2="88" y2="40" />
      </g>
    );
  }
  if (kind === "bjt") {
    return (
      <g stroke={stroke} fill="none">
        <line x1="28" y1="40" x2="48" y2="40" />
        <line x1="48" y1="22" x2="48" y2="58" />
        <line x1="48" y1="30" x2="72" y2="18" />
        <line x1="48" y1="50" x2="72" y2="62" />
        <polygon points="64,20 72,18 68,26" />
      </g>
    );
  }
  if (kind === "mos" || kind === "pair") {
    return (
      <g stroke={stroke} fill="none">
        <line x1="40" y1="16" x2="40" y2="64" />
        <line x1="48" y1="24" x2="48" y2="34" />
        <line x1="48" y1="36" x2="48" y2="46" />
        <line x1="48" y1="48" x2="48" y2="58" />
        <line x1="48" y1="29" x2="72" y2="29" />
        <line x1="48" y1="53" x2="72" y2="53" />
        <line x1="16" y1="40" x2="40" y2="40" />
      </g>
    );
  }
  if (kind === "inv") {
    return (
      <g stroke={stroke} fill="none">
        <polygon points="20,18 20,62 68,40" />
        <circle cx="74" cy="40" r="5" />
        <line x1="8" y1="40" x2="20" y2="40" />
        <line x1="79" y1="40" x2="92" y2="40" />
      </g>
    );
  }
  if (kind === "mirror") {
    return (
      <g stroke={stroke} fill="none">
        <rect x="18" y="22" width="22" height="36" />
        <rect x="52" y="22" width="22" height="36" />
        <line x1="29" y1="22" x2="63" y2="22" />
      </g>
    );
  }
  if (kind === "diff") {
    return (
      <g stroke={stroke} fill="none">
        <line x1="24" y1="16" x2="48" y2="36" />
        <line x1="72" y1="16" x2="48" y2="36" />
        <line x1="48" y1="36" x2="48" y2="64" />
        <circle cx="48" cy="36" r="3" />
      </g>
    );
  }
  if (kind === "ota") {
    return (
      <g stroke={stroke} fill="none">
        <polygon points="16,20 16,60 78,40" />
        <line x1="8" y1="30" x2="16" y2="30" />
        <line x1="8" y1="50" x2="16" y2="50" />
        <line x1="78" y1="40" x2="92" y2="40" />
      </g>
    );
  }
  return (
    <g stroke={stroke} fill="none">
      <rect x="16" y="24" width="28" height="32" />
      <rect x="52" y="24" width="28" height="32" />
      <line x1="44" y1="40" x2="52" y2="40" />
    </g>
  );
}

function Bench({ level, readout }: { level: Level; readout: Readout }) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-border bg-bg px-3 py-2">
      <svg viewBox="0 0 96 80" className="h-16 w-20 shrink-0 text-fg" aria-hidden="true">
        <DeviceGlyph kind={level.symbol} />
      </svg>
      <dl className="grid min-w-0 flex-1 grid-cols-3 gap-2">
        {readout.metrics.map((m) => (
          <div key={m.label} className="min-w-0">
            <dt className="truncate font-mono text-2xs text-faint">{m.label}</dt>
            <dd className="truncate font-mono text-xs text-fg">{m.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function AnalogView() {
  const loadExample = useLab((s) => s.loadExample);
  const source = useLab((s) => s.source);
  const example = useLab((s) => s.example);
  const [save, setSave] = useState<AnalogSave>(() => readAnalog());
  const [id, setId] = useState(1);
  const level = levelById(id);
  const knobs = save.knobs[String(id)] ?? level.defaults;
  const readout = useMemo(() => level.eval(knobs), [level, knobs]);

  function setKnob(key: string, value: number) {
    const next: AnalogSave = {
      ac: save.ac,
      knobs: { ...save.knobs, [String(id)]: { ...knobs, [key]: value } },
    };
    const row = level.eval(next.knobs[String(id)]!);
    if (row.pass && !next.ac.includes(id)) next.ac = [...next.ac, id].sort((a, b) => a - b);
    writeAnalog(next);
    setSave(next);
  }

  function downloadNotes() {
    const lines = readingsFromKnobs(save.knobs, save.ac);
    saveFile("wafer-analog-notes.pdf", analogNotebookPdf(lines), "application/pdf");
  }

  function downloadPack() {
    const lines = readingsFromKnobs(save.knobs, save.ac);
    const bytes = signoffZip({
      name: example.name,
      top: example.top,
      source,
      analogNote: `${lines.join("\n")}\n`,
    });
    saveFile("wafer-signoff.zip", bytes, "application/zip");
  }

  const solved = save.ac.length;

  return (
    <div className="flex min-h-0 flex-1 flex-col md:flex-row">
      <aside className="flex shrink-0 gap-1 overflow-x-auto border-b border-border p-2 md:w-56 md:flex-col md:overflow-y-auto md:border-r md:border-b-0 lg:w-64">
        <p className="hidden px-2 pb-2 font-mono text-2xs text-faint md:block">
          {solved}/10 in window
        </p>
        {LEVELS.map((l) => {
          const on = l.id === id;
          const ac = save.ac.includes(l.id);
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setId(l.id)}
              className={cn(
                "flex h-11 shrink-0 items-center gap-2 rounded-md px-2 text-left md:w-full",
                on ? "bg-elevated text-fg" : "text-muted",
              )}
            >
              <span className={cn("w-6 font-mono text-2xs", ac ? "text-phosphor" : "text-faint")}>
                {String(l.id).padStart(2, "0")}
              </span>
              <span className="truncate text-xs">{l.title}</span>
            </button>
          );
        })}
      </aside>

      <div className="min-h-0 flex-1 overflow-auto p-3 scrollbar-thin md:p-4">
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          <header className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-2xs text-faint">Level {level.id} of 10</p>
              <h2 className="text-lg font-medium tracking-tight">{level.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{level.aim}</p>
            </div>
            <p className={cn("font-mono text-xs", readout.pass ? "text-phosphor" : "text-warn")}>
              {readout.pass ? "In the window" : "Outside the window"}
            </p>
          </header>

          <Bench level={level} readout={readout} />
          <Curve level={level} knobs={knobs} />
          <p className="text-sm leading-relaxed text-muted">{readout.hint}</p>

          <div className="flex flex-col gap-3">
            {level.knobs.map((knob) => {
              const value = knobs[knob.id] ?? level.defaults[knob.id] ?? knob.min;
              return (
                <label key={knob.id} className="block">
                  <span className="mb-1 flex items-baseline justify-between gap-3 text-xs">
                    <span className="text-muted">{knob.label}</span>
                    <span className="font-mono text-fg">
                      {Number.isInteger(knob.step) ? value.toFixed(0) : value.toFixed(2)} {knob.unit}
                    </span>
                  </span>
                  <input
                    type="range"
                    min={knob.min}
                    max={knob.max}
                    step={knob.step}
                    value={value}
                    onChange={(e) => setKnob(knob.id, Number(e.target.value))}
                    className="h-11 w-full accent-phosphor"
                  />
                </label>
              );
            })}
          </div>

          <section className="rounded-md border border-border bg-surface p-3">
            <h3 className="mb-2 text-sm font-medium">Derivation</h3>
            <ol className="list-decimal space-y-2 pl-4 text-sm leading-relaxed text-muted">
              {level.derivation.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="rounded-md border border-border bg-surface p-3">
            <h3 className="mb-2 text-sm font-medium">On a real chip</h3>
            <p className="text-sm leading-relaxed text-muted">{level.industry}</p>
          </section>

          <details className="rounded-md border border-border bg-surface p-3">
            <summary className="cursor-pointer text-sm font-medium">Abbreviations</summary>
            <dl className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
              {GLOSSARY.map((term) => (
                <div key={term.short}>
                  <dt className="font-medium text-fg">
                    {term.short} <span className="font-normal text-muted">— {term.long}</span>
                  </dt>
                  <dd>{term.means}</dd>
                </div>
              ))}
            </dl>
          </details>

          <div className="flex flex-wrap gap-2 pb-6">
            <Button variant="outline" size="md" onClick={downloadNotes}>
              <Download className="size-3.5" />
              Notes PDF
            </Button>
            <Button variant="outline" size="md" onClick={downloadPack}>
              <FolderDown className="size-3.5" />
              Signoff pack
            </Button>
            <Button variant="primary" size="md" onClick={() => loadExample("scratch")}>
              Open scratch in Labs
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
