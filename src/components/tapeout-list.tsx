import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { TAPEOUT, TRACKS, trackOf, type TrackId } from "@/lib/soc/tapeout";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

type Props = {
  onPick?: () => void;
};

export function TapeoutList({ onPick }: Props) {
  const exampleId = useLab((s) => s.exampleId);
  const loadTapeout = useLab((s) => s.loadTapeout);
  const [q, setQ] = useState("");
  const [track, setTrack] = useState<"all" | TrackId>("all");

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return TAPEOUT.filter((p) => {
      if (track !== "all" && trackOf(p.id) !== track) return false;
      if (!s) return true;
      return `${p.id} ${p.title} ${p.i} ${p.o} ${p.rel} ${p.fail} ${p.why}`.toLowerCase().includes(s);
    });
  }, [q, track]);

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border px-3">
        <Search className="size-3.5 shrink-0 text-faint" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="P001, UART, CDC, TPU…"
          className="h-10 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-faint"
          aria-label="Filter tape-out projects"
        />
        <span className="font-mono text-2xs tabular-nums text-faint">{rows.length}</span>
      </div>
      <div className="flex shrink-0 flex-wrap gap-1 border-b border-border px-2 py-1.5">
        <TrackChip id="all" label="All" on={track === "all"} onClick={() => setTrack("all")} />
        {TRACKS.map((t) => (
          <TrackChip key={t.id} id={t.id} label={t.label} on={track === t.id} onClick={() => setTrack(t.id)} />
        ))}
      </div>
      <ul className="min-h-0 flex-1 overflow-auto py-1 scrollbar-thin">
        {rows.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => {
                loadTapeout(p.id);
                onPick?.();
              }}
              className={cn(
                "flex w-full items-start gap-2 px-3 py-2 text-left",
                p.id === exampleId ? "bg-elevated text-fg" : "text-muted hover:text-fg",
              )}
            >
              <span className="w-9 shrink-0 font-mono text-2xs text-accent">{p.id}</span>
              <span className="min-w-0">
                <span className="block truncate text-sm text-fg">{p.title}</span>
                <span className="block truncate font-mono text-2xs text-faint">
                  {p.i} → {p.o}
                </span>
              </span>
            </button>
          </li>
        ))}
        {rows.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No projects match.</li>}
      </ul>
    </div>
  );
}

function TrackChip({
  label,
  on,
  onClick,
}: {
  id: string;
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-8 shrink-0 rounded-sm px-2 font-mono text-2xs uppercase tracking-wide",
        on ? "bg-elevated text-fg" : "text-muted hover:text-fg",
      )}
    >
      {label}
    </button>
  );
}
