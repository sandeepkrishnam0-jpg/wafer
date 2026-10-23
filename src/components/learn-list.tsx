import { Check } from "lucide-react";
import { CMOS_META, LEARN_META } from "@/lib/learn";
import { PATH } from "@/lib/path/track";
import { DESK } from "@/lib/desk/track";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const DIFF_CLASS: Record<string, string> = {
  Easy: "text-phosphor",
  Medium: "text-warn",
  Hard: "text-danger",
  Expert: "text-accent",
};

export function LearnList({ onPick }: { onPick?: () => void }) {
  const learnId = useLab((s) => s.learnId);
  const loadLearn = useLab((s) => s.loadLearn);
  const query = useLab((s) => s.learnQuery);
  const setQuery = useLab((s) => s.setLearnQuery);
  const diff = useLab((s) => s.learnDiff);
  const setDiff = useLab((s) => s.setLearnDiff);
  const progress = useLab((s) => s.learnProgress);
  const track = useLab((s) => s.learnTrack);
  const setTrack = useLab((s) => s.setLearnTrack);
  const pathId = useLab((s) => s.pathId);
  const loadPath = useLab((s) => s.loadPath);
  const pathProgress = useLab((s) => s.pathProgress);
  const deskId = useLab((s) => s.deskId);
  const loadDesk = useLab((s) => s.loadDesk);
  const deskProgress = useLab((s) => s.deskProgress);
  const pool = track === "cmos" ? CMOS_META : LEARN_META;
  const solved =
    track === "path"
      ? Object.keys(pathProgress).length
      : track === "desk"
        ? Object.keys(deskProgress).length
        : pool.filter((p) => progress[p.id]?.status === "ac").length;
  const total = track === "path" ? PATH.length : track === "desk" ? DESK.length : pool.length;

  const rows = pool.filter((p) => {
    if (diff !== "All" && p.diff !== diff) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.id.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.rel.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
    );
  });

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div className="shrink-0 border-b border-border px-3 py-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-2xs tracking-wide text-muted uppercase">{track === "path" ? "Path" : track === "desk" ? "Desk" : "Problems"}</span>
          <span className="font-mono text-2xs tabular-nums text-phosphor">
            {solved}/{total}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1">
          {(
            [
              ["path", "Path"],
              ["levels", "Levels"],
              ["cmos", "CMOS"],
              ["desk", "Desk"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTrack(id)}
              className={cn(
                "h-8 flex-1 rounded-sm border font-mono text-2xs",
                track === id ? "border-accent bg-elevated text-fg" : "border-border text-muted",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {track !== "path" && track !== "desk" && (
          <>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search AND, FSM, UART…"
          className="mt-2 h-9 w-full rounded-sm border border-border bg-bg px-2 font-mono text-xs text-fg placeholder:text-faint"
        />
        <div className="mt-2 flex flex-wrap gap-1">
          {(["All", "Easy", "Medium", "Hard", "Expert"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDiff(d)}
              className={cn(
                "h-7 rounded-sm border px-2 font-mono text-2xs",
                diff === d ? "border-accent bg-elevated text-fg" : "border-border text-muted hover:text-fg",
              )}
            >
              {d}
            </button>
          ))}
        </div>
          </>
        )}
        {track === "path" && (
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Twelve stops. Verilog first, then the SystemVerilog words this queue can run. Check reads the wave.
          </p>
        )}
        {track === "desk" && (
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Eleven blocks a desk still asks for. Check drives the pins. This is not a job offer and it is not PrimeTime.
          </p>
        )}
      </div>
      <ul className="min-h-0 flex-1 overflow-auto scrollbar-thin">
        {track === "path"
          ? PATH.map((p, index) => {
              const ac = pathProgress[p.id] === "ac";
              const on = p.id === pathId;
              const stage = index === 0 || PATH[index - 1]!.stage !== p.stage;
              return (
                <li key={p.id}>
                  {stage && (
                    <div className="px-3 pt-3 pb-1 font-mono text-2xs tracking-wide text-faint uppercase">{p.stage}</div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      loadPath(p.id);
                      onPick?.();
                    }}
                    className={cn("flex w-full items-start gap-2 px-3 py-2.5 text-left", on ? "bg-elevated" : "hover:bg-elevated/60")}
                  >
                    <span className={cn("mt-0.5 size-4 shrink-0", ac ? "text-phosphor" : "text-faint")}>
                      {ac ? <Check className="size-4" /> : <span className="block size-1.5 translate-x-1.5 translate-y-1.5 rounded-full bg-line" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-mono text-2xs text-muted">{index + 1}</span>
                      <span className="block truncate text-xs text-fg">{p.title}</span>
                    </span>
                  </button>
                </li>
              );
            })
          : track === "desk"
            ? DESK.map((p, index) => {
                const ac = deskProgress[p.id] === "ac";
                const on = p.id === deskId;
                const stage = index === 0 || DESK[index - 1]!.stage !== p.stage;
                return (
                  <li key={p.id}>
                    {stage && (
                      <div className="px-3 pt-3 pb-1 font-mono text-2xs tracking-wide text-faint uppercase">{p.stage}</div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        loadDesk(p.id);
                        onPick?.();
                      }}
                      className={cn("flex w-full items-start gap-2 px-3 py-2.5 text-left", on ? "bg-elevated" : "hover:bg-elevated/60")}
                    >
                      <span className={cn("mt-0.5 size-4 shrink-0", ac ? "text-phosphor" : "text-faint")}>
                        {ac ? <Check className="size-4" /> : <span className="block size-1.5 translate-x-1.5 translate-y-1.5 rounded-full bg-line" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="font-mono text-2xs text-muted">{index + 1}</span>
                        <span className="block truncate text-xs text-fg">{p.title}</span>
                      </span>
                    </button>
                  </li>
                );
              })
            : rows.map((p) => {
          const ac = progress[p.id]?.status === "ac";
          const on = p.id === learnId;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  void loadLearn(p.id);
                  onPick?.();
                }}
                className={cn(
                  "flex w-full items-start gap-2 px-3 py-2.5 text-left",
                  on ? "bg-elevated" : "hover:bg-elevated/60",
                )}
              >
                <span className={cn("mt-0.5 size-4 shrink-0", ac ? "text-phosphor" : "text-faint")}>
                  {ac ? <Check className="size-4" /> : <span className="block size-1.5 translate-x-1.5 translate-y-1.5 rounded-full bg-line" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono text-2xs text-muted">{p.id}</span>
                    <span className={cn("font-mono text-2xs", DIFF_CLASS[p.diff])}>{p.diff}</span>
                  </span>
                  <span className="block truncate text-xs text-fg">{p.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
