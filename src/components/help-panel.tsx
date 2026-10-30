import { Button } from "@/components/ui/button";
import { useLab } from "@/lib/lab-store";

export function HelpPanel() {
  const open = useLab((s) => s.helpOpen);
  const setOpen = useLab((s) => s.setHelpOpen);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button type="button" className="absolute inset-0 bg-bg/70" aria-label="Close help" onClick={() => setOpen(false)} />
      <div
        role="dialog"
        aria-labelledby="help-title"
        className="relative z-10 max-h-[86dvh] w-full max-w-lg overflow-auto rounded-t-xl border border-border bg-surface p-6 shadow-2xl sm:rounded-xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="help-title" className="text-lg font-medium tracking-tight">
              Wafer
            </h2>
            <p className="text-sm text-muted">Open Verilog SoC lab</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Wafer elaborates a Verilog-2001 subset in the browser, then steps an Icarus-style event queue:
            combinational settle, posedge processes, non-blocking updates. It is the RTL + Sim stage of a tape-out —
            not Magic DRC.
          </p>
          <div>
            <h3 className="mb-1 font-medium text-fg">Workspaces</h3>
            <ul className="list-disc space-y-1 pl-4">
              <li>
                <strong className="text-fg">Labs</strong> — PicoSoC, Wishbone, UART, ALU, blinker.
              </li>
              <li>
                <strong className="text-fg">Learn</strong> — Levels (999 RTL problems) and CMOS 4e. Each problem explains, in
                plain words, where it lives, the math, every input and output, and how the solution works. Stub in,
                Submit against a hidden golden. Solutions sit in <code className="text-fg">learn/levels</code> and{" "}
                <code className="text-fg">learn/cmos-vlsi-4e/rtl</code>.
              </li>
              <li>
                <strong className="text-fg">Analog</strong> — ten device levels, diode law through matching. Notes download as a PDF.
                Scratch in Labs is your own RTL. Pack downloads a zip: rtl, netlist, DEF, timing, teaching GDS.
              </li>
              <li>
                <strong className="text-fg">Tape-out</strong> — 100 RTL projects (P001–P100). Pick from the catalog,
                then Elaborate / Reset / Step the DUT. Ctrl/⌘K searches.
              </li>
              <li>
                <strong className="text-fg">Handbook</strong> — textbook of chip-design problems (symptom → cause →
                fix). Open the linked Pxxx to simulate it.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-medium text-fg">Transport</h3>
            <p>
              Elaborate compiles the buffer. Reset pulses rst for two cycles. Step is one clock. Run advances 64
              cycles. Click a net on the die to dump it. Paste only <code className="text-fg">rtl.v</code> — testbenches
              stay in Icarus/Verilator. Pipeline chips (Spec…GDS) open the matching handbook article.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-medium text-fg">Subset</h3>
            <p>
              {
                "module, ANSI ports, signed (ignored as 2's-complement bits), wire/reg init, memories, assign, always @(*) / posedge, initial, if/else, case, for, NBA, concat, arithmetic >>>, $display / $finish."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
