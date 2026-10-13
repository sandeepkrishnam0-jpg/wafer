import { ISA, disasm } from "@/lib/soc/examples";
import { plainFromSource } from "@/lib/learn/plain";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

function netMap(snap: NonNullable<ReturnType<typeof useLab.getState>["snap"]>) {
  return new Map(snap.nets.map((n) => [n.name, n]));
}

export function InspectPanel() {
  const snap = useLab((s) => s.snap);
  const example = useLab((s) => s.example);
  const probes = useLab((s) => s.probes);
  const toggleProbe = useLab((s) => s.toggleProbe);
  const drivers = useLab((s) => s.drivers);
  const setDriver = useLab((s) => s.setDriver);

  const nets = snap ? netMap(snap) : new Map();
  const pc = parseInt(nets.get("pc_vis")?.hex ?? "0", 16) || 0;
  const imem = snap?.mems.find((m) => m.name === "imem" || m.name.endsWith(".imem"));
  const rf = snap?.mems.find((m) => m.name === "rf" || m.name.endsWith(".rf"));
  const tape = example.chapter === "tapeout";
  const teach = plainFromSource({
    id: example.id,
    title: example.name,
    i: example.contract?.i,
    o: example.contract?.o,
    rel: example.contract?.rel || example.blurb,
    why: example.why,
    clk: example.clkNote,
    fail: example.fail,
    top: example.top,
    source: example.source,
  });

  return (
    <div className="flex h-full min-h-0 flex-col overflow-auto bg-bg scrollbar-thin">
      <div className="flex h-9 shrink-0 items-center border-b border-border px-3">
        <span className="font-mono text-2xs tracking-wide text-muted uppercase">Probe</span>
      </div>

      {example.contract && (
        <section className="border-b border-border px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">Contract</h3>
          <p className="font-mono text-2xs leading-relaxed text-muted">
            I {example.contract.i}
            <br />O {example.contract.o}
            {example.contract.rel ? (
              <>
                <br />
                REL {example.contract.rel}
              </>
            ) : null}
          </p>
          {example.diff && <p className="mt-2 font-mono text-2xs uppercase text-faint">{example.diff}</p>}
        </section>
      )}

      <section className="border-b border-border px-3 py-3">
        <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">In plain words</h3>
        <Teach label="Where" text={teach.where} />
        <Teach label="Why" text={teach.why} />
        <Teach label="Math" text={teach.math} />
        <Teach label="Inputs" text={teach.inputs} />
        <Teach label="Outputs" text={teach.outputs} />
        <Teach label="How the code works" text={teach.solution} />
      </section>

      {tape && (example.why || example.fail || example.flow) && (
        <section className="border-b border-border px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">Notes</h3>
          {example.why && (
            <p className="text-2xs leading-relaxed text-muted">
              <span className="text-faint">Why </span>
              {example.why}
            </p>
          )}
          {example.fail && (
            <p className="mt-2 text-2xs leading-relaxed text-warn/90">
              <span className="text-faint">Fails </span>
              {example.fail}
            </p>
          )}
          {example.flow && (
            <p className="mt-2 text-2xs leading-relaxed text-muted">
              <span className="text-faint">P&R </span>
              {example.flow}
            </p>
          )}
        </section>
      )}

      {example.drivers.length > 0 && (
        <section className="border-b border-border px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">Inputs</h3>
          <div className="flex flex-col gap-2">
            {example.drivers.map((d) => (
              <label key={d.name} className="flex items-center justify-between gap-2">
                <span className="font-mono text-2xs text-muted">{d.name}</span>
                {d.width === 1 ? (
                  <button
                    type="button"
                    onClick={() => setDriver(d.name, drivers[d.name] ? 0 : 1)}
                    className={cn(
                      "h-8 min-w-11 rounded-sm px-3 font-mono text-xs tabular-nums",
                      drivers[d.name] ? "bg-phosphor/20 text-phosphor" : "bg-elevated text-muted",
                    )}
                  >
                    {drivers[d.name] ? "1" : "0"}
                  </button>
                ) : (
                  <input
                    value={(drivers[d.name] ?? 0).toString(16).toUpperCase()}
                    onChange={(e) => {
                      const v = parseInt(e.target.value.replace(/[^0-9a-fA-F]/g, "") || "0", 16);
                      const max = (1 << d.width) - 1;
                      setDriver(d.name, Number.isFinite(v) ? v & max : 0);
                    }}
                    className="h-8 w-20 rounded-sm border border-border bg-elevated px-2 font-mono text-xs tabular-nums text-fg outline-none focus:border-accent"
                    aria-label={d.name}
                    suppressHydrationWarning
                  />
                )}
              </label>
            ))}
          </div>
        </section>
      )}

      {(snap?.uart || example.probes.includes("uart_char")) && (
        <section className="border-b border-border px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">UART</h3>
          <pre className="min-h-16 rounded-sm bg-elevated px-2 py-2 font-mono text-xs leading-relaxed text-phosphor">
            {snap?.uart || <span className="text-faint">idle</span>}
          </pre>
        </section>
      )}

      {example.isa && imem && (
        <section className="border-b border-border px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">IMEM · PC {pc}</h3>
          <ol className="font-mono text-2xs leading-5">
            {imem.words.slice(0, 18).map((w, i) => {
              const word = parseInt(w, 16) || 0;
              return (
                <li
                  key={i}
                  className={cn("flex gap-2 rounded-xs px-1", i === pc && "bg-accent/15 text-fg", i !== pc && "text-muted")}
                >
                  <span className="w-5 tabular-nums text-faint">{i.toString(16).padStart(2, "0")}</span>
                  <span className="w-10 text-accent">{w}</span>
                  <span>{disasm(word)}</span>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {rf && (
        <section className="border-b border-border px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">Regfile</h3>
          <div className="grid grid-cols-4 gap-1 font-mono text-2xs tabular-nums">
            {rf.words.slice(0, 16).map((w, i) => (
              <div key={i} className="rounded-xs bg-elevated px-1.5 py-1 text-muted">
                <span className="text-faint">r{i}</span> {w}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="border-b border-border px-3 py-3">
        <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">Nets</h3>
        <ul className="flex flex-col gap-0.5">
          {(snap?.nets ?? [])
            .filter((n) => n.dir !== "internal" || probes.includes(n.name))
            .slice(0, 40)
            .map((n) => {
              const on = probes.includes(n.name);
              return (
                <li key={n.name}>
                  <button
                    type="button"
                    onClick={() => toggleProbe(n.name)}
                    className={cn(
                      "flex h-8 w-full items-center justify-between rounded-sm px-2 font-mono text-2xs",
                      on ? "bg-accent/10 text-fg" : "text-muted hover:bg-elevated",
                    )}
                  >
                    <span className="truncate">{n.name}</span>
                    <span className={cn("tabular-nums", on && "text-phosphor")}>{n.hex}</span>
                  </button>
                </li>
              );
            })}
        </ul>
      </section>

      {example.isa && (
        <section className="px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">ISA</h3>
          <table className="w-full font-mono text-2xs text-muted">
            <tbody>
              {ISA.map((r) => (
                <tr key={r.op} className="border-b border-border/60">
                  <td className="py-1 pr-2 text-accent">{r.op}</td>
                  <td className="py-1 pr-2 text-fg">{r.mnem}</td>
                  <td className="py-1">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {(snap?.console.length ?? 0) > 0 && (
        <section className="px-3 py-3">
          <h3 className="mb-2 font-mono text-2xs tracking-wide text-faint uppercase">$display</h3>
          <pre className="font-mono text-2xs leading-5 text-muted">{snap!.console.slice(-24).join("\n")}</pre>
        </section>
      )}
    </div>
  );
}

function Teach({ label, text }: { label: string; text: string }) {
  if (!text) return null;
  return (
    <p className="mt-2 whitespace-pre-wrap text-2xs leading-relaxed text-muted">
      <span className="text-faint">{label} </span>
      <span className="text-fg">{text}</span>
    </p>
  );
}
