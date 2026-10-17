import { useEffect, useRef, useState } from "react";
import { FORGE_STEPS, forgeIndex, runForgeStep, type ForgeReport, type ForgeStepId } from "@/lib/forge/flow";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

export function ForgeView() {
  const design = useLab((s) => s.example.name);
  const [reports, setReports] = useState<Partial<Record<ForgeStepId, ForgeReport>>>({});
  const [active, setActive] = useState<ForgeStepId>("netlist");
  const [running, setRunning] = useState<ForgeStepId | null>(null);
  const [progress, setProgress] = useState(0);
  const [live, setLive] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  useEffect(() => {
    setReports({});
    setLive([]);
    setActive("netlist");
    setProgress(0);
  }, [design]);

  const shown = running === active ? null : reports[active];
  const lines = running === active ? live : (shown?.log ?? []);

  function play(id: ForgeStepId, fix: boolean) {
    if (running) return;
    const prevId = FORGE_STEPS[forgeIndex(id) - 1]?.id;
    if (prevId && !reports[prevId]) return;
    if (timer.current) clearInterval(timer.current);
    const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
    const report = runForgeStep(id, {
      design,
      seed,
      fix,
      prior: prevId ? reports[prevId] ?? null : null,
    });
    setActive(id);
    setRunning(id);
    setProgress(4);
    setLive([report.log[0] ?? ""]);
    let i = 1;
    timer.current = setInterval(() => {
      i += 1;
      setLive(report.log.slice(0, i));
      setProgress(Math.min(100, Math.round((i / report.log.length) * 100)));
      if (i >= report.log.length) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setReports((curr) => {
          const next = { ...curr, [id]: report };
          for (const step of FORGE_STEPS) {
            if (forgeIndex(step.id) > forgeIndex(id)) delete next[step.id];
          }
          return next;
        });
        setRunning(null);
        setProgress(100);
      }
    }, 80);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-bg">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-3 py-2">
        <p className="min-w-0 flex-1 text-xs leading-relaxed text-muted">
          Ten-step teaching deck for <span className="font-mono text-fg">{design}</span>. Each Run step invents a
          report from the previous one. Timing misses are random so you can practice the fix. This is not Synopsys,
          Cadence, Verilator, or a foundry signoff.
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <ol className="flex max-h-52 shrink-0 flex-col gap-1 overflow-auto border-b border-border p-2 md:max-h-none md:w-72 md:border-r md:border-b-0">
          {FORGE_STEPS.map((step, index) => {
            const prev = FORGE_STEPS[index - 1]?.id;
            const locked = Boolean(prev && !reports[prev]);
            const report = reports[step.id];
            const on = active === step.id;
            return (
              <li key={step.id} className={cn("rounded-sm border px-2 py-1.5", on ? "border-accent bg-elevated" : "border-transparent")}>
                <button type="button" className="flex w-full items-center gap-2 text-left" onClick={() => setActive(step.id)}>
                  <span className={cn("size-1.5 shrink-0 rounded-full", report ? (report.ok ? "bg-phosphor" : "bg-danger") : "bg-line")} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-2xs text-faint">{index + 1}</span>
                    <span className="block truncate text-xs text-fg">{step.label}</span>
                  </span>
                </button>
                <div className="mt-1.5 flex gap-1">
                  <button
                    type="button"
                    disabled={locked || running !== null}
                    onClick={() => play(step.id, false)}
                    className="h-9 flex-1 rounded-sm border border-border font-mono text-2xs text-fg disabled:opacity-40"
                  >
                    {running === step.id ? "Running" : "Run step"}
                  </button>
                  <button
                    type="button"
                    disabled={!report || report.ok || running !== null}
                    onClick={() => play(step.id, true)}
                    className="h-9 rounded-sm border border-border px-2 font-mono text-2xs text-phosphor disabled:opacity-40"
                  >
                    Fix
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
        <section className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="grid shrink-0 grid-cols-2 gap-2 p-3 sm:grid-cols-5">
            {(shown?.metrics ?? [
              { label: "Utilization", value: "—" },
              { label: "WNS", value: "—" },
              { label: "TNS", value: "—" },
              { label: "DRC", value: "—" },
              { label: "LVS", value: "—" },
            ]).map((m) => (
              <div key={m.label} className="rounded-sm border border-border bg-surface px-2 py-1.5">
                <div className="font-mono text-2xs text-faint">{m.label}</div>
                <div className={cn("font-mono text-sm", m.value.startsWith("-") || (m.label === "DRC" && m.value !== "0" && m.value !== "—") ? "text-danger" : "text-fg")}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>
          {running === active && (
            <div className="mx-3 h-1 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-phosphor transition-[width] duration-100" style={{ width: `${progress}%` }} />
            </div>
          )}
          {shown && shown.violations.length > 0 && (
            <ul className="mx-3 mt-3 max-h-36 space-y-2 overflow-auto">
              {shown.violations.map((v) => (
                <li key={v.id} className="rounded-sm border border-danger/40 bg-danger/10 px-2 py-1.5 text-xs leading-relaxed">
                  <span className="font-mono text-2xs text-danger">{v.kind}</span> {v.detail}
                  <span className="mt-1 block text-muted">{v.hint}</span>
                </li>
              ))}
            </ul>
          )}
          <pre className="m-3 min-h-0 flex-1 overflow-auto rounded-sm border border-border bg-[#0a0c0a] p-3 font-mono text-2xs leading-relaxed text-phosphor scrollbar-thin">
            {lines.length ? lines.join("\n") : "Pick a step and press Run step. The log is a mock EDA terminal."}
          </pre>
        </section>
      </div>
    </div>
  );
}
