import { useEffect } from "react";
import {
  CircleHelp,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Square,
} from "lucide-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { CodeEditor } from "@/components/code-editor";
import { DieView } from "@/components/die-view";
import { HelpPanel } from "@/components/help-panel";
import { InspectPanel } from "@/components/inspect-panel";
import { Button } from "@/components/ui/button";
import { WaferMark } from "@/components/wafer-mark";
import { Waveform } from "@/components/waveform";
import { EXAMPLES, useLab, type MobileTab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

const TABS: { id: MobileTab; label: string }[] = [
  { id: "code", label: "RTL" },
  { id: "die", label: "Die" },
  { id: "waves", label: "Waves" },
  { id: "probe", label: "Probe" },
];

export function LabShell() {
  const exampleId = useLab((s) => s.exampleId);
  const loadExample = useLab((s) => s.loadExample);
  const compile = useLab((s) => s.compile);
  const reset = useLab((s) => s.reset);
  const step = useLab((s) => s.step);
  const run = useLab((s) => s.run);
  const stop = useLab((s) => s.stop);
  const running = useLab((s) => s.running);
  const snap = useLab((s) => s.snap);
  const errors = useLab((s) => s.errors);
  const mobileTab = useLab((s) => s.mobileTab);
  const setMobileTab = useLab((s) => s.setMobileTab);
  const setHelpOpen = useLab((s) => s.setHelpOpen);
  const example = useLab((s) => s.example);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inField = tag === "TEXTAREA" || tag === "INPUT";
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        compile();
        return;
      }
      if (inField) return;
      if (e.key === "F10" || e.key === ".") {
        e.preventDefault();
        step();
      } else if (e.key === "F5" || e.key === " ") {
        e.preventDefault();
        if (running) stop();
        else run();
      } else if (e.key === "Escape") {
        stop();
        setHelpOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compile, step, run, stop, running, setHelpOpen]);

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-bg text-fg">
      <header className="flex shrink-0 items-center gap-2 border-b border-border px-2 py-1.5 md:px-3">
        <WaferMark className="size-7 shrink-0" />
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <h1 className="text-sm font-medium tracking-tight">Wafer</h1>
            <span className="hidden text-[11px] text-muted sm:inline">Open Verilog SoC Lab</span>
          </div>
        </div>
        <div className="ml-auto hidden min-w-0 items-center gap-1 overflow-x-auto scrollbar-thin md:flex md:flex-nowrap">
          {EXAMPLES.map((ex) => (
            <Button
              key={ex.id}
              variant={ex.id === exampleId ? "primary" : "ghost"}
              size="sm"
              onClick={() => loadExample(ex.id)}
            >
              {ex.name}
            </Button>
          ))}
        </div>
        <Button variant="ghost" size="icon-sm" className="ml-1 md:ml-2" onClick={() => setHelpOpen(true)} aria-label="Help">
          <CircleHelp className="size-4" />
        </Button>
      </header>

      <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-border px-2 py-1.5 md:hidden scrollbar-thin">
        {EXAMPLES.map((ex) => (
          <Button
            key={ex.id}
            variant={ex.id === exampleId ? "primary" : "outline"}
            size="sm"
            onClick={() => loadExample(ex.id)}
          >
            {ex.name}
          </Button>
        ))}
      </div>

      <div className="flex shrink-0 items-center gap-1.5 border-b border-border px-2 py-1.5 md:px-3">
        <Button variant="primary" size="sm" onClick={() => compile()} className="min-h-10 md:min-h-8">
          Elaborate
        </Button>
        <Button variant="outline" size="sm" onClick={reset} className="min-h-10 md:min-h-8" aria-label="Reset">
          <RotateCcw className="size-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </Button>
        <Button variant="outline" size="sm" onClick={step} className="min-h-10 md:min-h-8" aria-label="Step clock">
          <SkipForward className="size-3.5" />
          <span className="hidden sm:inline">Step</span>
        </Button>
        {running ? (
          <Button variant="outline" size="sm" onClick={stop} className="min-h-10 md:min-h-8">
            <Pause className="size-3.5" />
            Stop
          </Button>
        ) : (
          <Button variant="phosphor" size="sm" onClick={() => run(64)} className="min-h-10 md:min-h-8">
            <Play className="size-3.5" />
            Run
          </Button>
        )}
        <div className="ml-auto flex items-center gap-3 font-mono text-[11px] tabular-nums text-muted">
          {errors.length > 0 && <span className="text-danger">{errors.length} err</span>}
          <span>cyc {snap?.cycle ?? 0}</span>
          <span className="hidden sm:inline">{snap?.time ?? 0} ns</span>
          {snap?.finished && (
            <span className="inline-flex items-center gap-1 text-warn">
              <Square className="size-2.5 fill-warn" /> $finish
            </span>
          )}
        </div>
      </div>

      <p className="hidden border-b border-border px-3 py-1.5 text-[12px] text-muted md:block">{example.blurb}</p>

      <div className="hidden min-h-0 flex-1 md:flex">
        <Group orientation="horizontal" className="h-full w-full" defaultLayout={{ main: 58, side: 42 }}>
          <Panel id="main" minSize="28">
            <Group orientation="vertical" className="h-full" defaultLayout={{ editor: 58, waves: 42 }}>
              <Panel id="editor" minSize="22">
                <CodeEditor />
              </Panel>
              <Separator className="h-px bg-border data-active:bg-accent" />
              <Panel id="waves" minSize="18">
                <Waveform />
              </Panel>
            </Group>
          </Panel>
          <Separator className="w-px bg-border data-active:bg-accent" />
          <Panel id="side" minSize="24">
            <Group orientation="vertical" className="h-full" defaultLayout={{ die: 56, probe: 44 }}>
              <Panel id="die" minSize="24">
                <DieView />
              </Panel>
              <Separator className="h-px bg-border data-active:bg-accent" />
              <Panel id="probe" minSize="18">
                <InspectPanel />
              </Panel>
            </Group>
          </Panel>
        </Group>
      </div>

      <div className="min-h-0 flex-1 md:hidden">
        {mobileTab === "code" && <CodeEditor />}
        {mobileTab === "die" && <DieView />}
        {mobileTab === "waves" && <Waveform />}
        {mobileTab === "probe" && <InspectPanel />}
      </div>

      <nav className="flex shrink-0 border-t border-border md:hidden">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMobileTab(t.id)}
            className={cn(
              "h-12 flex-1 font-mono text-[11px] tracking-wide uppercase",
              mobileTab === t.id ? "bg-elevated text-fg" : "text-muted",
            )}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <HelpPanel />
    </div>
  );
}
