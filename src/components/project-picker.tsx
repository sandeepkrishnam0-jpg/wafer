import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TapeoutList } from "@/components/tapeout-list";
import { EXAMPLES, useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

export function ProjectPicker() {
  const open = useLab((s) => s.pickerOpen);
  const setOpen = useLab((s) => s.setPickerOpen);
  const workspace = useLab((s) => s.workspace);
  const exampleId = useLab((s) => s.exampleId);
  const loadExample = useLab((s) => s.loadExample);
  const [q, setQ] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-start sm:pt-16">
      <button type="button" className="absolute inset-0 bg-bg/70" aria-label="Close picker" onClick={() => setOpen(false)} />
      <div
        role="dialog"
        aria-label="Choose a design"
        className="relative z-10 flex max-h-[80dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-xl border border-border bg-surface shadow-2xl sm:rounded-xl"
      >
        {workspace === "lab" ? (
          <>
            <div className="flex items-center gap-2 border-b border-border px-3 py-2">
              <Search className="size-4 shrink-0 text-faint" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Filter labs"
                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-faint"
              />
              <Button variant="ghost" size="icon-sm" onClick={() => setOpen(false)} aria-label="Close">
                <X className="size-4" />
              </Button>
            </div>
            <ul className="overflow-auto p-2 scrollbar-thin">
              {EXAMPLES.filter(
                (e) => e.name.toLowerCase().includes(q.toLowerCase()) || e.blurb.toLowerCase().includes(q.toLowerCase()),
              ).map((ex) => (
                <li key={ex.id}>
                  <button
                    type="button"
                    onClick={() => loadExample(ex.id)}
                    className={cn(
                      "flex w-full flex-col items-start rounded-md px-3 py-2.5 text-left",
                      ex.id === exampleId ? "bg-elevated" : "hover:bg-elevated/60",
                    )}
                  >
                    <span className="text-sm font-medium text-fg">{ex.name}</span>
                    <span className="text-xs text-muted">{ex.blurb}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-border px-3 py-2">
              <span className="text-sm font-medium">Tape-out projects</span>
              <Button variant="ghost" size="icon-sm" onClick={() => setOpen(false)} aria-label="Close">
                <X className="size-4" />
              </Button>
            </div>
            <div className="h-96 min-h-0">
              <TapeoutList onPick={() => setOpen(false)} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
