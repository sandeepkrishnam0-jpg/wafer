import { Button } from "@/components/ui/button";
import { useLab } from "@/lib/lab-store";

export function HelpPanel() {
  const open = useLab((s) => s.helpOpen);
  const setOpen = useLab((s) => s.setHelpOpen);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-bg/70"
        aria-label="Close help"
        onClick={() => setOpen(false)}
      />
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
            Wafer is a browser RTL simulator. It elaborates a Verilog-2001 subset, then steps an
            Icarus-style event queue: combinational settle, posedge processes, non-blocking updates.
          </p>
          <div>
            <h3 className="mb-1 font-medium text-fg">Open-source lineage</h3>
            <ul className="list-disc space-y-1 pl-4">
              <li>Event queue after Icarus Verilog / IEEE 1364</li>
              <li>Hierarchy flatten after Yosys</li>
              <li>Wave dump after GTKWave</li>
              <li>PicoSoC / PicoRV32-inspired tiny core (Clifford Wolf)</li>
              <li>Wishbone-style addr/data/we fabric</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-medium text-fg">Supported subset</h3>
            <p>
              module, ANSI ports, wire/reg/integer, memories, assign, always @(*) and posedge,
              initial, if/else, case, for, blocking and NBA, concat, part-select, $display / $finish.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-medium text-fg">Transport</h3>
            <p>
              Elaborate compiles the buffer. Reset pulses rst for two cycles. Step is one clock.
              Run advances 64 cycles. Click a net on the die to add it to the dump.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
