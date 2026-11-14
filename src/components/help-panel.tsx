import { Button } from "@/components/ui/button";
import { GLOSSARY } from "@/lib/glossary";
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
            <p className="text-sm text-muted">Open Verilog system-on-chip lab</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Wafer elaborates a Verilog-2001 subset in the browser, then steps an event queue in the style of Icarus:
            combinational logic settles, rising-edge processes run, then non-blocking updates land. That is the
            register-transfer and simulation part of a tape-out. It is not a design-rule check.
          </p>
          <div>
            <h3 className="mb-1 font-medium text-fg">Workspaces</h3>
            <ul className="list-disc space-y-1 pl-4">
              <li>
                <strong className="text-fg">Labs</strong> — PicoSoC, Wishbone, a serial port (UART), an arithmetic unit
                (ALU), and a blinker.
              </li>
              <li>
                <strong className="text-fg">Learn</strong> — levels (999 register-transfer problems) and CMOS VLSI. Each
                problem says, in plain words, where it lives, the math, every input and output, and how the solution
                works. Start from the stub, then Submit. The checker compares your module with a hidden correct design.
                Solutions sit in <code className="text-fg">learn/levels</code> and{" "}
                <code className="text-fg">learn/cmos-vlsi-4e/rtl</code>.
              </li>
              <li>
                <strong className="text-fg">Analog</strong> — ten device levels, from the diode law through transistor
                matching. The notes download as a PDF. Scratch, in Labs, is a blank block you edit. Elaborate, then walk Spec through GDS. The SDC clock goes red when the period is too short. Lengthen it, or shorten the logic, until slack is positive. Pack downloads a zip: the Verilog, a gate netlist, a placement file (DEF), a timing note, and a teaching layout (GDSII).
              </li>
              <li>
                <strong className="text-fg">Tape-out</strong> — 100 projects (P001–P100). Pick one from the catalog, then
                Elaborate, Reset, and Step the design. Ctrl or ⌘K searches.
              </li>
              <li>
                <strong className="text-fg">Handbook</strong> — chip-design problems, written as symptom, cause, and fix.
                Open the linked project to simulate it. The first article spells out the abbreviations.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-medium text-fg">Transport</h3>
            <p>
              Elaborate compiles the buffer. Reset pulses reset for two cycles. Step is one clock. Run advances 64
              cycles. Click a net on the die to print it. Paste only <code className="text-fg">rtl.v</code>. Testbenches
              stay in Icarus or Verilator. The flow bar (specification through layout) opens the matching handbook
              article on a double-click.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-medium text-fg">What the parser accepts</h3>
            <p>
              Modules, ANSI ports, signed values kept as two’s-complement bits, wire and reg initialization, memories,
              assign, always @(*) and posedge, initial, if and else, case, for, non-blocking assignment, concatenation,
              arithmetic right shift, and $display and $finish.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-medium text-fg">Abbreviations</h3>
            <dl className="space-y-2">
              {GLOSSARY.map((term) => (
                <div key={term.short}>
                  <dt className="font-medium text-fg">
                    {term.short}{" "}
                    <span className="font-normal text-muted">— {term.long}</span>
                  </dt>
                  <dd>{term.means}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
