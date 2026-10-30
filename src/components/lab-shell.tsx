import { useEffect } from "react";
import {
  Activity,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Code2,
  Cpu,
  Download,
  Layers,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Terminal,
} from "lucide-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { CodeEditor } from "@/components/code-editor";
import { DieView } from "@/components/die-view";
import { FlowCanvas } from "@/components/flow-canvas";
import { FlowStrip } from "@/components/flow-strip";
import { ForgeView } from "@/components/forge-view";
import { HandbookView } from "@/components/handbook-view";
import { AnalogView } from "@/components/analog-view";
import { HelpPanel } from "@/components/help-panel";
import { InspectPanel } from "@/components/inspect-panel";
import { LearnList } from "@/components/learn-list";
import { LearnResults, LearnStatement } from "@/components/learn-panel";
import { ProjectPicker } from "@/components/project-picker";
import { TapeoutList } from "@/components/tapeout-list";
import { Button } from "@/components/ui/button";
import { WaferMark } from "@/components/wafer-mark";
import { Waveform } from "@/components/waveform";
import { articlesForProject } from "@/lib/handbook";
import { readingsFromKnobs, signoffZip } from "@/lib/analog/pack";
import { readAnalog } from "@/lib/analog/progress";
import { saveFile } from "@/lib/analog/save-file";
import { CMOS_COUNT, LEARN_COUNT } from "@/lib/learn";
import { PATH } from "@/lib/path/track";
import { DESK } from "@/lib/desk/track";
import { EXAMPLES, useLab, type MobileTab, type Workspace } from "@/lib/lab-store";
import { TAPEOUT } from "@/lib/soc/tapeout";
import { cn } from "@/lib/utils";

const LAB_TABS: { id: MobileTab; label: string }[] = [
  { id: "list", label: "List" },
  { id: "code", label: "RTL" },
  { id: "die", label: "Die" },
  { id: "waves", label: "Waves" },
  { id: "probe", label: "Probe" },
];

const LEARN_TABS: { id: MobileTab; label: string }[] = [
  { id: "list", label: "List" },
  { id: "code", label: "RTL" },
  { id: "die", label: "Spec" },
  { id: "waves", label: "Waves" },
  { id: "probe", label: "Judge" },
];

const WORKSPACES: { id: Workspace; label: string; icon: typeof Cpu }[] = [
  { id: "lab", label: "Labs", icon: Cpu },
  { id: "learn", label: "Learn", icon: Code2 },
  { id: "analog", label: "Analog", icon: Activity },
  { id: "tapeout", label: "Tape-out", icon: Layers },
  { id: "forge", label: "Forge", icon: Terminal },
  { id: "book", label: "Handbook", icon: BookOpen },
];

function StagePane() {
  const stage = useLab((s) => s.flowStage);
  if (stage === "sim") return <DieView />;
  return <FlowCanvas />;
}

export function LabShell() {
  const workspace = useLab((s) => s.workspace);
  const setWorkspace = useLab((s) => s.setWorkspace);
  const exampleId = useLab((s) => s.exampleId);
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
  const source = useLab((s) => s.source);
  const setPickerOpen = useLab((s) => s.setPickerOpen);
  const setBookId = useLab((s) => s.setBookId);
  const learnId = useLab((s) => s.learnId);
  const learnProgress = useLab((s) => s.learnProgress);
  const learnTrack = useLab((s) => s.learnTrack);
  const pathId = useLab((s) => s.pathId);
  const pathProgress = useLab((s) => s.pathProgress);
  const deskId = useLab((s) => s.deskId);
  const deskProgress = useLab((s) => s.deskProgress);
  const checkPath = useLab((s) => s.checkPath);
  const checkDesk = useLab((s) => s.checkDesk);
  const submitLearn = useLab((s) => s.submitLearn);
  const related = articlesForProject(example.id);
  const poolIds =
    learnTrack === "cmos" ? CMOS_COUNT : learnTrack === "path" ? PATH.length : learnTrack === "desk" ? DESK.length : LEARN_COUNT;
  const solved =
    learnTrack === "path"
      ? Object.keys(pathProgress).length
      : learnTrack === "desk"
        ? Object.keys(deskProgress).length
        : Object.entries(learnProgress).filter(([id, e]) => e.status === "ac" && (learnTrack === "cmos" ? id.startsWith("C") : id.startsWith("L"))).length;

  const labName = EXAMPLES.find((e) => e.id === exampleId)?.name;
  const tapeTitle = TAPEOUT.find((p) => p.id === exampleId)?.title;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inField = tag === "TEXTAREA" || tag === "INPUT";
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (workspace !== "book" && workspace !== "learn" && workspace !== "analog") setPickerOpen(true);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        if (workspace === "learn") {
          if (learnTrack === "path") checkPath();
          else if (learnTrack === "desk") checkDesk();
          else submitLearn();
        } else compile();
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
        setPickerOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compile, step, run, stop, running, setHelpOpen, setPickerOpen, workspace, submitLearn, learnTrack, checkPath, checkDesk]);

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-bg text-fg">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-2 md:px-3">
        <WaferMark className="size-7 shrink-0" />
        <h1 className="hidden text-sm font-medium tracking-tight sm:block">Wafer</h1>

        <nav className="flex items-center rounded-md border border-border bg-surface p-0.5" aria-label="Workspace">
          {WORKSPACES.map((w) => {
            const Icon = w.icon;
            const on = workspace === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setWorkspace(w.id)}
                aria-label={w.label}
                aria-current={on ? "page" : undefined}
                title={w.label}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-sm px-2 text-xs font-medium sm:px-2.5",
                  on ? "bg-elevated text-fg" : "text-muted hover:text-fg",
                )}
              >
                <Icon className="size-3.5" />
                <span className="max-sm:sr-only text-2xs sm:text-xs">{w.label}</span>
              </button>
            );
          })}
        </nav>

        {workspace !== "book" && workspace !== "learn" && workspace !== "analog" && (
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="flex min-w-0 max-w-40 items-center gap-1.5 rounded-md border border-border bg-surface px-2 h-9 text-left hover:bg-elevated sm:max-w-xs"
          >
            <span className="truncate font-mono text-xs text-fg">
              {workspace === "tapeout" ? exampleId : labName ?? example.name}
            </span>
            <span className="hidden truncate text-2xs text-muted md:inline">
              {workspace === "tapeout" ? tapeTitle : null}
            </span>
            <ChevronDown className="ml-auto size-3.5 shrink-0 text-faint" />
          </button>
        )}
        {workspace === "learn" && (
          <span className="hidden min-w-0 truncate font-mono text-xs text-muted sm:inline">
            {learnTrack === "path" ? pathId : learnTrack === "desk" ? deskId : learnId} · {solved}/{poolIds} accepted
          </span>
        )}

        <Button variant="ghost" size="icon-sm" className="ml-auto" onClick={() => setHelpOpen(true)} aria-label="Help">
          <CircleHelp className="size-4" />
        </Button>
      </header>

      {workspace === "book" ? (
        <HandbookView />
      ) : workspace === "forge" ? (
        <ForgeView />
      ) : workspace === "analog" ? (
        <AnalogView />
      ) : (
        <>
          <div className="flex h-12 shrink-0 items-center gap-1.5 border-b border-border px-2 md:h-10 md:px-3">
            <Button variant="primary" size="sm" onClick={() => compile()} className="min-h-10 md:min-h-8">
              Elaborate
            </Button>
            {workspace === "learn" && learnTrack !== "path" && learnTrack !== "desk" && (
              <Button variant="phosphor" size="sm" onClick={submitLearn} className="min-h-10 md:min-h-8">
                Submit
              </Button>
            )}
            {workspace === "learn" && (learnTrack === "path" || learnTrack === "desk") && (
              <Button variant="phosphor" size="sm" onClick={learnTrack === "desk" ? checkDesk : checkPath} className="min-h-10 md:min-h-8">
                Check
              </Button>
            )}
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
            <div className="ml-auto flex items-center gap-2 font-mono text-2xs tabular-nums text-muted">
              <Button
                variant="ghost"
                size="sm"
                className="min-h-10 md:min-h-8"
                aria-label="Download signoff pack"
                onClick={() => {
                  const bench = readAnalog();
                  const note = `${readingsFromKnobs(bench.knobs, bench.ac).join("\n")}\n`;
                  saveFile(
                    "wafer-signoff.zip",
                    signoffZip({ name: example.name, top: example.top, source, analogNote: note }),
                    "application/zip",
                  );
                }}
              >
                <Download className="size-3.5" />
                <span className="hidden sm:inline">Pack</span>
              </Button>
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

          {workspace !== "learn" && <FlowStrip />}

          <div className="hidden shrink-0 border-b border-border px-3 py-1.5 md:block">
            <div className="flex items-start gap-3">
              <p className="min-w-0 flex-1 truncate text-xs text-muted">{example.blurb}</p>
              {related.length > 0 && (
                <div className="flex shrink-0 flex-wrap justify-end gap-1">
                  {related.slice(0, 4).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setBookId(a.id)}
                      className="h-7 rounded-sm border border-border px-2 font-mono text-2xs text-muted hover:text-fg"
                    >
                      {a.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden min-h-0 flex-1 md:flex">
            {workspace === "tapeout" && (
              <aside className="flex w-56 shrink-0 flex-col border-r border-border min-h-0 lg:w-64">
                <TapeoutList />
              </aside>
            )}
            {workspace === "learn" && (
              <aside className="flex w-56 shrink-0 flex-col border-r border-border min-h-0 lg:w-64">
                <LearnList />
              </aside>
            )}
            {workspace === "learn" ? (
              <Group orientation="horizontal" className="h-full w-full" defaultLayout={{ main: 62, side: 38 }}>
                <Panel id="main" minSize="28">
                  <Group orientation="vertical" className="h-full" defaultLayout={{ spec: 38, editor: 62 }}>
                    <Panel id="spec" minSize="18">
                      <LearnStatement />
                    </Panel>
                    <Separator className="h-px bg-border data-active:bg-accent" />
                    <Panel id="editor" minSize="22">
                      <CodeEditor />
                    </Panel>
                  </Group>
                </Panel>
                <Separator className="w-px bg-border data-active:bg-accent" />
                <Panel id="side" minSize="22">
                  <Group orientation="vertical" className="h-full" defaultLayout={{ judge: 58, waves: 42 }}>
                    <Panel id="judge" minSize="22">
                      <LearnResults />
                    </Panel>
                    <Separator className="h-px bg-border data-active:bg-accent" />
                    <Panel id="waves" minSize="16">
                      <Waveform />
                    </Panel>
                  </Group>
                </Panel>
              </Group>
            ) : (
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
                      <StagePane />
                    </Panel>
                    <Separator className="h-px bg-border data-active:bg-accent" />
                    <Panel id="probe" minSize="18">
                      <InspectPanel />
                    </Panel>
                  </Group>
                </Panel>
              </Group>
            )}
          </div>

          <div className="min-h-0 flex-1 md:hidden">
            {mobileTab === "list" &&
              (workspace === "tapeout" ? (
                <TapeoutList onPick={() => setMobileTab("code")} />
              ) : workspace === "learn" ? (
                <LearnList onPick={() => setMobileTab("code")} />
              ) : (
                <MobileLabs />
              ))}
            {mobileTab === "code" && <CodeEditor />}
            {mobileTab === "die" && (workspace === "learn" ? <LearnStatement /> : <StagePane />)}
            {mobileTab === "waves" && <Waveform />}
            {mobileTab === "probe" && (workspace === "learn" ? <LearnResults /> : <InspectPanel />)}
          </div>

          <nav className="flex shrink-0 border-t border-border bg-surface md:hidden" aria-label="Lab views">
            {(workspace === "learn" ? LEARN_TABS : LAB_TABS).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setMobileTab(t.id)}
                className={cn(
                  "relative h-12 flex-1 font-mono text-2xs tracking-wide uppercase",
                  mobileTab === t.id ? "text-fg" : "text-muted",
                )}
              >
                {mobileTab === t.id && <span className="absolute inset-x-3 top-0 h-0.5 bg-accent" />}
                {t.label}
              </button>
            ))}
          </nav>
        </>
      )}

      <ProjectPicker />
      <HelpPanel />
    </div>
  );
}

function MobileLabs() {
  const loadExample = useLab((s) => s.loadExample);
  const exampleId = useLab((s) => s.exampleId);
  const setMobileTab = useLab((s) => s.setMobileTab);

  return (
    <ul className="h-full overflow-auto p-2 scrollbar-thin">
      {EXAMPLES.map((ex) => (
        <li key={ex.id}>
          <button
            type="button"
            onClick={() => {
              loadExample(ex.id);
              setMobileTab("code");
            }}
            className={cn("w-full rounded-md px-3 py-3 text-left", ex.id === exampleId ? "bg-elevated" : "")}
          >
            <div className="text-sm font-medium">{ex.name}</div>
            <div className="text-xs text-muted">{ex.blurb}</div>
          </button>
        </li>
      ))}
    </ul>
  );
}
