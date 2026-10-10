import { useMemo } from "react";
import { Check, Eye, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleIo } from "@/lib/learn";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const DIFF_CLASS: Record<string, string> = {
  Easy: "text-phosphor",
  Medium: "text-warn",
  Hard: "text-danger",
  Expert: "text-accent",
};

export function LearnStatement() {
  const p = useLab((s) => s.learnProblem);
  const busy = useLab((s) => s.learnBusy);
  const samples = useMemo(() => (p ? sampleIo(p) : []), [p]);
  if (busy || !p) {
    return <div className="p-4 text-xs text-muted">{busy ? "Loading golden…" : "Pick a problem."}</div>;
  }
  return (
    <div className="h-full overflow-auto p-4 scrollbar-thin">
      <div className="flex flex-wrap items-baseline gap-2">
        <h2 className="text-base font-medium tracking-tight">{p.title}</h2>
        <span className={cn("font-mono text-2xs", DIFF_CLASS[p.diff])}>{p.diff}</span>
        <span className="font-mono text-2xs text-muted">{p.id}</span>
      </div>
      <div className="mt-1 flex flex-wrap gap-1">
        {p.tags.map((t) => (
          <span key={t} className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-2xs text-muted">
            {t}
          </span>
        ))}
      </div>
      <Spec label="I" text={p.i} />
      <Spec label="O" text={p.o} />
      <Spec label="REL" text={p.rel} />
      {p.why ? <Spec label="WHY" text={p.why} /> : null}
      {p.clk ? <Spec label="CLK" text={p.clk} /> : null}
      {p.fail ? <Spec label="FAIL" text={p.fail} /> : null}
      <h3 className="mt-4 font-mono text-2xs tracking-wide text-muted uppercase">Sample I/O (from golden)</h3>
      <div className="mt-1 overflow-x-auto">
        <table className="w-full font-mono text-2xs">
          <thead>
            <tr className="text-muted">
              <th className="py-1 pr-3 text-left font-medium">Inputs</th>
              <th className="py-1 text-left font-medium">Outputs</th>
            </tr>
          </thead>
          <tbody>
            {samples.map((s, i) => (
              <tr key={i} className="border-t border-border">
                <td className="py-1 pr-3 text-fg">{fmt(s.poke)}</td>
                <td className="py-1 text-phosphor">{fmt(s.expected)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Implement <code className="text-fg">{p.top}</code> with the given ports. Submit runs the hidden golden on the
        same vectors — same contract as a Verilator self-checking TB.
      </p>
    </div>
  );
}

function Spec({ label, text }: { label: string; text: string }) {
  return (
    <p className="mt-2 text-xs leading-relaxed">
      <span className="font-mono text-2xs text-muted">{label} </span>
      <span className="text-fg">{text}</span>
    </p>
  );
}

function fmt(obj: Record<string, string | number>): string {
  return Object.entries(obj)
    .map(([k, v]) => `${k}=${v}`)
    .join("  ");
}

export function LearnResults() {
  const result = useLab((s) => s.learnResult);
  const submit = useLab((s) => s.submitLearn);
  const reset = useLab((s) => s.resetLearnCode);
  const show = useLab((s) => s.learnShowSolution);
  const setShow = useLab((s) => s.setLearnShowSolution);
  const p = useLab((s) => s.learnProblem);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border px-2 py-2">
        <Button variant="phosphor" size="sm" onClick={submit} disabled={!p} className="min-h-10 md:min-h-8">
          <Send className="size-3.5" />
          Submit
        </Button>
        <Button variant="outline" size="sm" onClick={reset} className="min-h-10 md:min-h-8">
          <RotateCcw className="size-3.5" />
          Stub
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setShow(!show)} className="min-h-10 md:min-h-8">
          <Eye className="size-3.5" />
          {show ? "Hide solution" : "Solution"}
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 scrollbar-thin">
        {!result && <p className="text-xs text-muted">Submit to run the golden judge. Visible samples first, then hidden vectors.</p>}
        {result && (
          <div>
            <div
              className={cn(
                "flex items-center gap-2 font-mono text-xs",
                result.status === "accepted" ? "text-phosphor" : "text-danger",
              )}
            >
              {result.status === "accepted" && <Check className="size-4" />}
              <span>{result.message}</span>
              <span className="text-muted">{result.ms.toFixed(0)} ms</span>
              <span className="text-muted">
                {result.passed}/{result.total}
              </span>
            </div>
            <ul className="mt-2 space-y-1">
              {result.cases.map((c) => (
                <li
                  key={c.id}
                  className={cn("rounded-sm border px-2 py-1.5 font-mono text-2xs", c.ok ? "border-border text-muted" : "border-danger/40 text-danger")}
                >
                  <span className={c.ok ? "text-phosphor" : "text-danger"}>{c.ok ? "PASS" : "FAIL"}</span>{" "}
                  {c.id}
                  {c.hidden ? " (hidden)" : ""}
                  {!c.ok && c.detail && c.detail !== "hidden" ? `  ${c.detail}` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
