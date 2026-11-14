import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHAPTERS, HANDBOOK, articleById, searchHandbook } from "@/lib/handbook";
import { plainArticle } from "@/lib/learn/plain";
import { useLab } from "@/lib/lab-store";
import { cn } from "@/lib/utils";

export function HandbookView() {
  const q = useLab((s) => s.bookQuery);
  const setQ = useLab((s) => s.setBookQuery);
  const id = useLab((s) => s.bookId);
  const setId = useLab((s) => s.setBookId);
  const loadTapeout = useLab((s) => s.loadTapeout);
  const hits = searchHandbook(q);
  const article = id ? articleById(id) : undefined;
  const showIndex = !article;

  return (
    <div className="flex min-h-0 flex-1">
      <aside className="hidden w-72 shrink-0 flex-col border-r border-border md:flex">
        <div className="flex h-11 items-center gap-2 border-b border-border px-3">
          <Search className="size-3.5 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Latch, hold, CDC, DRC…"
            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-faint"
            aria-label="Search handbook"
          />
        </div>
        <nav className="min-h-0 flex-1 overflow-auto py-2 scrollbar-thin">
          <button
            type="button"
            onClick={() => setId("")}
            className={cn(
              "mb-2 w-full px-3 py-2 text-left text-sm",
              showIndex ? "bg-elevated text-fg" : "text-muted hover:text-fg",
            )}
          >
            Symptom index
          </button>
          {CHAPTERS.map((ch) => {
            const items = hits.filter((a) => a.chapter === ch);
            if (!items.length) return null;
            return (
              <div key={ch} className="mb-3">
                <h2 className="px-3 pb-1 font-mono text-2xs uppercase tracking-wide text-faint">{ch}</h2>
                <ul>
                  {items.map((a) => (
                    <li key={a.id}>
                      <button
                        type="button"
                        onClick={() => setId(a.id)}
                        className={cn(
                          "flex w-full px-3 py-2 text-left text-sm leading-snug",
                          a.id === article?.id ? "bg-elevated text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        {a.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </aside>

      <div className="min-h-0 flex-1 overflow-auto px-4 py-5 scrollbar-thin md:px-8 md:py-6">
        <div className="md:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-md border border-border bg-surface px-3">
            <Search className="size-3.5 text-faint" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search problems…"
              className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-faint"
              aria-label="Search handbook"
            />
          </div>
        </div>

        {showIndex || !article ? (
          <Index onOpen={setId} hits={hits} />
        ) : (
          <article className="max-w-2xl">
            <button
              type="button"
              onClick={() => setId("")}
              className="mb-4 inline-flex h-10 items-center gap-1.5 text-sm text-muted hover:text-fg md:hidden"
            >
              <ArrowLeft className="size-4" />
              Index
            </button>
            <p className="font-mono text-2xs uppercase tracking-wide text-faint">{article.chapter}</p>
            <h1 className="mt-1 text-2xl font-medium tracking-tight text-fg">{article.title}</h1>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-fg">{plainArticle(article)}</p>

            <dl className="mt-5 grid gap-3">
              <div className="rounded-md border border-border bg-surface px-4 py-3">
                <dt className="font-mono text-2xs uppercase tracking-wide text-faint">Symptom</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg">{article.symptom}</dd>
              </div>
              <div className="rounded-md border border-border bg-surface px-4 py-3">
                <dt className="font-mono text-2xs uppercase tracking-wide text-warn">Cause</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg">{article.cause}</dd>
              </div>
              <div className="rounded-md border border-border bg-surface px-4 py-3">
                <dt className="font-mono text-2xs uppercase tracking-wide text-phosphor">Fix</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg">{article.fix}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
              {article.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {article.projects.length > 0 && (
              <div className="mt-8">
                <h2 className="font-mono text-2xs uppercase tracking-wide text-faint">Open in tape-out lab</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {article.projects.map((pid) => (
                    <Button key={pid} variant="outline" size="sm" className="min-h-10" onClick={() => loadTapeout(pid)}>
                      {pid}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </article>
        )}
      </div>
    </div>
  );
}

function Index({
  onOpen,
  hits,
}: {
  onOpen: (id: string) => void;
  hits: typeof HANDBOOK;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-2xs uppercase tracking-wide text-faint">Textbook</p>
      <h1 className="mt-1 text-2xl font-medium tracking-tight text-fg">Chip design handbook</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Symptom, cause, and fix for register-transfer code, clocks, static timing, layout checks, and bring-up.
        Open a project to simulate the design in Tape-out. This app is the simulation stage, not a layout design-rule checker.
        Short names are in Abbreviations, the first article.
      </p>
      <p className="mt-1 text-sm text-faint">{HANDBOOK.length} articles · 100 tape-out projects</p>

      <h2 className="mt-8 font-mono text-2xs uppercase tracking-wide text-faint">Lookup by symptom</h2>
      <ul className="mt-2 divide-y divide-border rounded-md border border-border">
        {hits.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              onClick={() => onOpen(a.id)}
              className="flex w-full flex-col gap-0.5 px-4 py-3 text-left hover:bg-elevated"
            >
              <span className="text-sm text-fg">{a.symptom}</span>
              <span className="font-mono text-2xs text-faint">
                {a.title} · {a.chapter}
              </span>
            </button>
          </li>
        ))}
        {hits.length === 0 && (
          <li className="px-4 py-8 text-center text-sm text-muted">No articles match that search.</li>
        )}
      </ul>
    </div>
  );
}
