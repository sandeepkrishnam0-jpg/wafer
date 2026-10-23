import { useMemo } from "react";
import { Check, Eye, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleIo } from "@/lib/learn";
import { plainTeach } from "@/lib/learn/plain";
import { pathById, pathLowerNotes } from "@/lib/path/track";
import { deskById } from "@/lib/desk/track";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const DIFF_CLASS: Record<string, string> = {
  Easy: "text-phosphor",
  Medium: "text-warn",
  Hard: "text-danger",
  Expert: "text-accent",
};

export function LearnStatement() {
  const track = useLab((s) => s.learnTrack);
  const pathId = useLab((s) => s.pathId);
  const deskId = useLab((s) => s.deskId);
  const source = useLab((s) => s.source);
  const p = useLab((s) => s.learnProblem);
  const busy = useLab((s) => s.learnBusy);
  const samples = useMemo(() => (p ? sampleIo(p) : []), [p]);
  const teach = useMemo(() => (p ? plainTeach(p) : null), [p]);
  if (track === "path" || track === "desk") {
    const stop = track === "desk" ? deskById(deskId) : pathById(pathId);
    const notes = track === "path" ? pathLowerNotes(source) : [];
    return (
      <div className="h-full overflow-auto p-4 scrollbar-thin">
        <p className="font-mono text-2xs tracking-wide text-muted uppercase">{stop.stage}</p>
        <h2 className="mt-1 text-base font-medium tracking-tight">{stop.title}</h2>
        <p className="mt-3 text-xs leading-relaxed text-fg">{stop.coach}</p>
        {notes.length > 0 && (
          <ul className="mt-4 space-y-1">
            {notes.map((n) => (
              <li key={n} className="font-mono text-2xs text-phosphor">
                {n}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs leading-relaxed text-muted">
          {track === "desk"
            ? "Check drives the pins and reads the wave. Path is the climb before this. Levels is the long drill. Forge is the factory story, not a timer."
            : "Elaborate and Step show the wave. Check tells you if the contract holds. Levels is the drill after this climb. Forge is the factory after the last stop."}
        </p>
      </div>
    );
  }
  if (busy || !p || !teach) {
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
      <Block title="Where this lives" text={teach.where} />
      <Block title="Why you are doing this" text={teach.why} />
      <Block title="The math" text={teach.math} />
      <Block title="Inputs — what you are given" text={teach.inputs} />
      <Block title="Outputs — what you must produce" text={teach.outputs} />
      <Block title="How to solve it" text={teach.how} />
      <h3 className="mt-4 font-mono text-2xs tracking-wide text-muted uppercase">Try these numbers</h3>
      <p className="mt-1 text-xs leading-relaxed text-muted">
        Each row is an experiment. The left side is what we set. The right side is the only correct answer. Your story
        about the math has to match every row.
      </p>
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
        Formal contract — I {p.i}. O {p.o}. REL {p.rel}. Implement <code className="text-fg">{p.top}</code>. Submit
        checks you against a hidden copy of the solution.
      </p>
      <Block title="How the solution works" text={teach.solution} />
    </div>
  );
}

function Block({ title, text }: { title: string; text: string }) {
  return (
    <section className="mt-4">
      <h3 className="font-mono text-2xs tracking-wide text-muted uppercase">{title}</h3>
      <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-fg">{text}</p>
    </section>
  );
}

function fmt(obj: Record<string, string | number>): string {
  return Object.entries(obj)
    .map(([k, v]) => `${k}=${v}`)
    .join("  ");
}

export function LearnResults() {
  const track = useLab((s) => s.learnTrack);
  const pathResult = useLab((s) => s.pathResult);
  const deskResult = useLab((s) => s.deskResult);
  const checkPath = useLab((s) => s.checkPath);
  const checkDesk = useLab((s) => s.checkDesk);
  const result = useLab((s) => s.learnResult);
  const submit = useLab((s) => s.submitLearn);
  const reset = useLab((s) => s.resetLearnCode);
  const show = useLab((s) => s.learnShowSolution);
  const setShow = useLab((s) => s.setLearnShowSolution);
  const p = useLab((s) => s.learnProblem);

  if (track === "path" || track === "desk") {
    const note = track === "desk" ? deskResult : pathResult;
    const check = track === "desk" ? checkDesk : checkPath;
    return (
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border px-2 py-2">
          <Button variant="phosphor" size="sm" onClick={check} className="min-h-10 md:min-h-8">
            <Check className="size-3.5" />
            Check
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
          {!note && <p className="text-xs leading-relaxed text-muted">Check drives the ports and reads the wave. A red note tells you the number that was wrong.</p>}
          {note && <p className={cn("text-xs leading-relaxed", note.ok ? "text-phosphor" : "text-danger")}>{note.note}</p>}
        </div>
      </div>
    );
  }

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
