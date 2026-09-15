import { useMemo, useRef } from "react";
import { highlightVerilog } from "@/lib/verilog";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

export function CodeEditor() {
  const source = useLab((s) => s.source);
  const setSource = useLab((s) => s.setSource);
  const compile = useLab((s) => s.compile);
  const errors = useLab((s) => s.errors);
  const dirty = useLab((s) => s.dirty);
  const example = useLab((s) => s.example);
  const preRef = useRef<HTMLPreElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const html = useMemo(() => highlightVerilog(source), [source]);
  const lines = source.split("\n").length;
  const errLines = new Set(errors.map((e) => e.line));

  function syncScroll() {
    const ta = taRef.current;
    const pre = preRef.current;
    const gutter = gutterRef.current;
    if (!ta) return;
    if (pre) {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
    }
    if (gutter) gutter.scrollTop = ta.scrollTop;
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-border px-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] tracking-wide text-muted uppercase">
            {example.top}.v
          </span>
          {dirty && <span className="size-1.5 rounded-full bg-warn" title="Uncompiled edits" />}
        </div>
        <span className="hidden font-mono text-[10px] text-faint sm:inline">Ctrl/⌘ + Enter to elaborate</span>
      </div>
      {errors.length > 0 && (
        <div className="border-b border-danger/30 bg-danger/10 px-3 py-2 font-mono text-[11px] text-danger">
          {errors.map((e, i) => (
            <div key={`${e.line}-${i}`}>
              {e.line}:{e.col} {e.message}
            </div>
          ))}
        </div>
      )}
      <div className="relative min-h-0 flex-1">
        <div
          ref={gutterRef}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 overflow-hidden border-r border-border bg-surface pt-3 font-mono text-[12.5px] leading-[1.55] text-faint"
        >
          {Array.from({ length: lines }, (_, i) => (
            <span
              key={i}
              className={cn("pr-2 text-right tabular-nums", errLines.has(i + 1) && "text-danger")}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <pre
          ref={preRef}
          className="editor-overlay pointer-events-none absolute inset-0 overflow-hidden bg-bg pt-3 pr-3 pb-8 pl-12 text-fg"
          aria-hidden
          dangerouslySetInnerHTML={{ __html: html + "\n" }}
        />
        <textarea
          ref={taRef}
          value={source}
          spellCheck={false}
          onScroll={syncScroll}
          onChange={(e) => setSource(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              compile();
            }
            if (e.key === "Tab") {
              e.preventDefault();
              const el = e.currentTarget;
              const start = el.selectionStart;
              const end = el.selectionEnd;
              const next = source.slice(0, start) + "  " + source.slice(end);
              setSource(next);
              requestAnimationFrame(() => {
                el.selectionStart = el.selectionEnd = start + 2;
              });
            }
          }}
          className="editor-area absolute inset-0 z-20 resize-none bg-transparent pt-3 pr-3 pb-8 pl-12 text-transparent caret-fg outline-none"
          aria-label="Verilog source"
        />
      </div>
    </div>
  );
}
