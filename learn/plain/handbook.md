# Handbook — plain-language bug stories

Each page is something that goes wrong while designing a chip, told simply: what you notice, why it happens, and what you change.

## Write the I/O contract before the RTL

Chapter: Getting started

This page is “Write the I/O contract before the RTL”. It is not a new puzzle to code. It is a “something went wrong” story.

Before any code, say what goes in, what comes out, and the rule that connects them. That is like writing the rules of a game before you play.

What you notice: TB and DUT disagree on when an output is valid.

Why it happens: Hardware is wires over time, not a function return. `we` vs `valid` vs a level GPIO were never named.

What you change: For every block list I, O, and REL (the relation, including which clock edge). Then write the TB to that contract.

More detail: A chip does not “return.” Ports hold values. Combinational REL updates in the same delta; sequential REL updates after posedge clk.

More detail: Wafer’s tape-out cards print I / O / REL on every project. If you cannot fill those three lines, you are not ready to elaborate.

## Wafer vs Icarus vs Verilator vs OpenLane

Chapter: Getting started

This page is “Wafer vs Icarus vs Verilator vs OpenLane”. It is not a new puzzle to code. It is a “something went wrong” story.

Before any code, say what goes in, what comes out, and the rule that connects them. That is like writing the rules of a game before you play.

What you notice: Pasting `tb.v` into Wafer. Expecting DRC from Step.

Why it happens: Three simulators and one P&R flow were treated as one button.

What you change: Wafer: paste `rtl.v` only, Elaborate / Reset / Step. Icarus/Verilator: `run_project.sh Pxxx`. OpenLane: `config.json` + `sdc.tcl` after sim PASS.

More detail: Wafer is an event-driven Verilog-2001 subset (IEEE 1364 queue, NBA, 4-state). It is the Sim stage of the same pipeline as OpenLane, not a foundry.

More detail: Supported: module, ANSI ports, signed (as two’s-complement bits), wire/reg init, memories, assign, always @(*) and posedge, initial, if/else, case, for, NBA, concat, >>>, $display / $finish / $fatal.

More detail: Not in the browser: SDF, Liberty, Magic DRC, delay-based `#` TBs, generate, interfaces, SystemVerilog assertions.

## X on a register after elaborate

Chapter: RTL & simulation

This page is “X on a register after elaborate”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Waves show X on q, LED, or PC. The TB `$fatal`s on `!==`.

Why it happens: Flops power up unknown. Reset was not held through a posedge, or the TB sampled on the launch edge.

What you change: Hold rst ≥ 1 rising clock (Wafer Reset does two). Sample outputs on negedge or the next cycle. Never skip reset in silicon either — the board pin is the same net.

More detail: Wafer Reset pulses rst for two cycles then releases it, matching a kind tester. If you poke rst yourself, hold it while you Step at least once.

More detail: Active-low names (`rst_n`, `rst_n_async`) assert as 0. Mix polarity with the PCB and the chip looks dead.

## Blocking `=` vs NBA `<=` in a clocked always

Chapter: RTL & simulation

This page is “Blocking `=` vs NBA `<=` in a clocked always”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Sim passes in Wafer, fails in Icarus, or a jump never happens.

Why it happens: Two NBAs to the same reg in one edge: last writer wins. Mixing `=` and `<=` on architectural state races the event queue.

What you change: Clocked state uses `<=` only. One assignment per dest per edge, with `if/else` not two sequential NBAs that both fire.

More detail: Classic CPU bug: `if (load) pc <= tgt; pc <= pc + 1;` — the increment always wins. Write `else pc <= pc + 1`.

More detail: Wafer’s queue is Icarus-shaped (IEEE 1364). If you need the race to be visible, Step one clock and watch the dump.

## Inferred latch (missing default)

Chapter: RTL & simulation

This page is “Inferred latch (missing default)”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Yosys warns `latch inferred`. STA grows a level-sensitive path. Silicon holds a stale op.

Why it happens: `always @(*)` case without `default`, or an `if` that does not assign every dest on every path.

What you change: Assign a default before the case, or add `default: y = …`. Latches are legal only when you meant a clock-gate / ICG cell from the PDK.

More detail: Wafer will happily simulate a latch as combo with a hole. OpenLane will not. Lint with Verilator `--lint-only` before you dream of GDS.

## Combinational loop

Chapter: RTL & simulation

This page is “Combinational loop”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Sim never finishes, or Verilator UNOPTFLAT. Wafer hits its settle cap.

Why it happens: `assign q = ~q` or a mux that feeds itself with no flop.

What you change: Break the loop with a flop (T-flop / toggle). Do not “fix” it with a delay.

More detail: P072 is the legal toggle. The illegal `assign q = ~q` is documented, not shipped — it hangs event-driven simulators.

## X-optimism and 4-state vs 2-state

Chapter: RTL & simulation

This page is “X-optimism and 4-state vs 2-state”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Icarus/Wafer PASS, Verilator or silicon FAIL. `casex` treated X as don’t-care.

Why it happens: Verilog `==` vs `===`. `casex`/`casez` hide X. 2-state sim (Verilator default) never produces X so reset bugs go missing.

What you change: Compare with `!==` in TBs when you mean 4-state. Prefer `case` with a default. Run Verilator *and* Icarus. Wafer is 4-state like Icarus.

More detail: `if (sel)` is true for X in some tools and false in others. Explicit `if (sel === 1'b1)` when the bit can be unknown.

## Sim vs synthesis mismatch

Chapter: RTL & simulation

This page is “Sim vs synthesis mismatch”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: RTL sim PASS, gate-level or FPGA/ASIC FAIL with the same vectors.

Why it happens: `initial` for reset (stripped). `#delay` as logic. `integer` as a net. Blocking in combo that reads a reg it writes. `bufif`/tri without OE.

What you change: Reset in an `always @(posedge clk)` (or async as specified). No delays in synthesizable RTL. Memories as arrays, not `initial $readmemh` without a ROM `case`.

More detail: Wafer will run `initial` blocks. OpenLane will not put them in GDS. Treat `initial` as TB-only except for ROM tables you also write as a case.

## FSM encoding: binary vs one-hot

Chapter: RTL & simulation

This page is “FSM encoding: binary vs one-hot”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Illegal state on SEU, or a huge combo decode on a binary FSM.

Why it happens: Binary is dense but needs a full decode; a bit-flip lands in a valid other state. One-hot is wide; a 2-hot is illegal.

What you change: TinyTapeout: binary is fine (P030/P031). Safety-critical: one-hot + checker (P081). Always define what happens on an illegal state — `default` back to IDLE.

More detail: Do not let Yosys pick encoding without looking at the report. `fsm_encoding` is a synthesis decision, not a comment in the RTL.

## RAM inference vs flops

Chapter: RTL & simulation

This page is “RAM inference vs flops”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: Area explodes. STA dies on a “RAM.” TinyTapeout will not fit.

Why it happens: An array of regs without a single write-clock became a pile of flops. Or you expected SKY130 `sky130_sram_*` macros to appear from Verilog.

What you change: P027 is flop-RAM (async read) — OK at 16×8. Real SRAM is a hard macro + wrapper, not `reg [7:0] mem [0:1023]`.

More detail: OpenLane will not magically insert SRAM. If you need density, instantiate a PDK SRAM compiler output and wrap it. Student tiles stay flop-RAM.

## Signed vs unsigned (and `>>>`)

Chapter: RTL & simulation

This page is “Signed vs unsigned (and `>>>`)”. It is not a new puzzle to code. It is a “something went wrong” story.

Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.

What you notice: ReLU never fires. Right-shift fills 0 on negatives. Compare looks inverted.

Why it happens: Verilog is unsigned unless the operand is `signed`. `>>` is logical. A 16-bit negative compared with `< 0` without signed context is a large positive.

What you change: Test the MSB for sign (P058). Use `>>>` for arithmetic shift. Wafer treats `signed` as two’s-complement bits and implements `>>>`.

More detail: Do not rely on `$signed()` in this browser subset. Bit tricks (`x[15]`, saturating add P015) port to every PDK.

## Clock enable, not a gated clock

Chapter: Clock, reset, CDC

This page is “Clock enable, not a gated clock”. It is not a new puzzle to code. It is a “something went wrong” story.

The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.

What you notice: Extra clocks, hold chaos, or CTS builds a tree on a data AND.

Why it happens: `assign gclk = clk & en`. When en falls while clk is high you get a runt pulse.

What you change: Keep clk toggling; use `if (en) q <= d` (P008). Industry uses a PDK ICG *cell* with a latch, never an AND2.

More detail: P041 exists so you can see the AND. Do not tape it out as a clock. SDC must never `create_clock` on that net.

## Two-flop synchronizer (and when 1FF lies)

Chapter: Clock, reset, CDC

This page is “Two-flop synchronizer (and when 1FF lies)”. It is not a new puzzle to code. It is a “something went wrong” story.

The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.

What you notice: Sim PASS, silicon rarely samples a button wrong. “Works in Wafer.”

Why it happens: An async input into one flop. Event-driven 0/1 sim cannot show metastability.

What you change: 2FF (P039) for a 1-bit level. Multi-bit buses need Gray pointers (P042) plus an async FIFO (P043), not bit-wise 2FF.

More detail: P077 is the bad 1FF. Its TB will pass. That is the lesson. NVIDIA still uses the same 2FF cell, just billions of them.

## Async assert, sync deassert

Chapter: Clock, reset, CDC

This page is “Async assert, sync deassert”. It is not a new puzzle to code. It is a “something went wrong” story.

The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.

What you notice: A flop comes out of reset on a different cycle than its neighbor. Recovery/removal STA fails.

Why it happens: Async reset released near a clock edge. Or sync reset in RTL mapped to a lib cell with an unused async pin.

What you change: Use a reset synchronizer (P040). Prefer sync reset in this lab (maps everywhere). False-path the assert edge in SDC.

More detail: TinyTapeout boards have one reset pin. Get polarity right before you debug the ALU.

## Do not use a data net as a clock

Chapter: Clock, reset, CDC

This page is “Do not use a data net as a clock”. It is not a new puzzle to code. It is a “something went wrong” story.

The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.

What you notice: STA has two clocks you did not name. Hold fails on the slow net. CTS builds a second tree.

Why it happens: P020 divide-by-2 `clk_div` fed into another always @(posedge clk_div). Combo decode used as a clock.

What you change: One root clock. Enables for slow logic (P008, P045 tick). If you must divide, `create_generated_clock` and treat it as a real clock — not a GPIO.

More detail: Wafer will clock anything you posedge. OpenROAD CTS will not like a glitchy net named `tick` used as a clock.

## Reset polarity vs the board

Chapter: Clock, reset, CDC

This page is “Reset polarity vs the board”. It is not a new puzzle to code. It is a “something went wrong” story.

The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.

What you notice: Chip is permanently in reset, or never resets. ID register is X or stuck.

Why it happens: RTL uses `if (rst)` (active high). Board pull-up + button to GND is active low. Or the opposite.

What you change: Name the pin `rst` or `rst_n` and keep that contract through SDC, wrapper, and the PCB. P040 is the async-low / sync-high pattern.

More detail: Wafer Reset drives `rst` high then low, and `rst_n` / `rst_n_async` low then high. Match the name to the polarity.

## Bounce on a pad is not a clock edge

Chapter: Clock, reset, CDC

This page is “Bounce on a pad is not a clock edge”. It is not a new puzzle to code. It is a “something went wrong” story.

The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.

What you notice: One button press increments a counter by 20. Edge detector fires on noise.

Why it happens: Mechanical bounce and slow edges into a posedge flop. P091 is a 0→1 pulse on a clean bit — not a pad.

What you change: Debounce in the sample clock (P080, 2-sample). Then edge-detect the *stable* level. Never clock a domain from a pad.

More detail: If the pad is truly async, 2FF first (P039), then debounce. Order matters.

## Setup fail (path too deep)

Chapter: Timing & STA

This page is “Setup fail (path too deep)”. It is not a new puzzle to code. It is a “something went wrong” story.

After gates are placed, electricity takes time to travel. If the answer arrives after the clock tick, the notebook writes the old number.

What you notice: OpenSTA: negative slack on ALU/MAC. Fine at 20 ns, dead at 1 ns.

Why it happens: Combinational cone (adder, 4×4 mul, decode+execute) longer than the period minus setup.

What you change: Add a pipeline flop (P054) or slow the clock in `sdc.tcl`. Do not rewrite the Boolean — retiming is a flop, not a new ISA.

More detail: The RTL does not mention nanometers. A 4-bit adder is legal on SKY130 @ 50 MHz and inside a 2 nm GPU. Only the period and the Liberty change.

More detail: Wafer cannot catch setup. A green Run is necessary and not sufficient.

## Hold fail (too fast after CTS)

Chapter: Timing & STA

This page is “Hold fail (too fast after CTS)”. It is not a new puzzle to code. It is a “something went wrong” story.

After gates are placed, electricity takes time to travel. If the answer arrives after the clock tick, the notebook writes the old number.

What you notice: RTL sim PASS, gate-level with SDF FAIL. Scan chain especially.

Why it happens: Short data path vs a slow clock tree leaf. Hold is a place-and-route problem more often than an RTL problem.

What you change: Delay cells / routing, not extra logic in the source. Do not “fix hold” by adding a software wait in the TB.

More detail: Scan stitching (P064) is the usual hold magnet: a long SE/SI net across the die.

## Multicycle paths must match the RTL

Chapter: Timing & STA

This page is “Multicycle paths must match the RTL”. It is not a new puzzle to code. It is a “something went wrong” story.

After gates are placed, electricity takes time to travel. If the answer arrives after the clock tick, the notebook writes the old number.

What you notice: STA red on a path that is specified as 4 cycles, or silicon uses data that STA thought had 4.

Why it happens: `set_multicycle_path 4` in SDC but the RTL captures every cycle — or the opposite.

What you change: Document the capture cadence in the README *and* the SDC. P076 pulses valid every 4 clocks; that is the contract.

More detail: Wrong MCP is how a chip that “met timing” still fails in the lab.

## SDC: one clock, I/O delay, false reset

Chapter: Timing & STA

This page is “SDC: one clock, I/O delay, false reset”. It is not a new puzzle to code. It is a “something went wrong” story.

After gates are placed, electricity takes time to travel. If the answer arrives after the clock tick, the notebook writes the old number.

What you notice: STA looks closed but pads miss the board. Combo blocks have no clock at all.

Why it happens: Missing `set_input_delay` / `set_output_delay`. Combo DUT without a virtual clock. `create_clock` on a data net named clk (illegal ICG).

What you change: Each tape-out folder ships `sdc.tcl`. Sequential: `create_clock -period 20 [get_ports clk]`. Combo: virtual clock. False-path reset.

More detail: 20 ns is TinyTapeout-friendly (50 MHz). Fantasy N2 STA is a smaller period on the same file, plus a PDK you do not have.

## Clock tree skew and fanout

Chapter: Timing & STA

This page is “Clock tree skew and fanout”. It is not a new puzzle to code. It is a “something went wrong” story.

After gates are placed, electricity takes time to travel. If the answer arrives after the clock tick, the notebook writes the old number.

What you notice: Pre-CTS setup closed, post-CTS hold/setup move. High-fanout `clk` or `rst` warnings.

Why it happens: You treated clk as zero-skew in RTL. Real CTS inserts buffers; a 128-bit enable still needs a tree.

What you change: Let OpenROAD CTS build the tree. Do not hand-buffer clk in Verilog. Split wide enables. Max-fanout in the OpenLane config, not in RTL.

More detail: Wafer Step is zero-delay. Skew does not exist here. That is why a green lab is not a green GDS.

## OpenLane DRC checks (Magic)

Chapter: Layout & signoff

This page is “OpenLane DRC checks (Magic)”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: OpenLane `5-gds-or-drc` / Magic DRC count > 0. KLayout DRC also red.

Why it happens: The GDS violates the SKY130 (or IHP130/GF180) design rules: min width, min spacing, via enclosure, min area, off-grid, notch, same-net spacing, poly/metal density, tap spacing.

What you change: Do not “fix DRC” in Verilog. Rerun the flow with a larger DIEAREA, lower utilization, and the PDK’s tap/decap/fill/antenna diode insertion ON. Inspect the Magic DRC report for the *layer + rule name*, then change floorplan or keep-out — not the Boolean.

More detail: Magic DRC is a geometry checker against the technology file (`sky130A.tech`). It does not know about clocks or X. A clean Wafer Run cannot predict it.

More detail: Typical SKY130 flags: `met1.s / met1.w` (spacing/width), `via.en` (via not covered by metal), `li.a` (min area), `offgrid`, `nwell.t` (tap too far), `poly.d` (density), `areaid.drc` leftovers from a pinched pin.

More detail: KLayout DRC (OpenLane2 / some TT flows) is a second, often stricter, deck. Both must be zero before you ship GDS. LVS is a *different* check (Netgen) — nets vs schematic, not widths.

More detail: Student honesty: you are on 130 nm TinyTapeout. TSMC N2 DRC decks are NDA and not in this app.

## DRC antenna and density

Chapter: Layout & signoff

This page is “DRC antenna and density”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: Magic DRC flags antenna on a long route to a pad. Density / tapcell errors.

Why it happens: Plasma during etch charges a long metal stub attached to a thin gate. Missing tap/decap. Metal density below the foundry window.

What you change: Let the flow insert diodes and metal fill. Do not “fix” antenna in Verilog. Keep TinyTapeout util reasonable; RAM-as-flops explode area.

More detail: Wafer and Icarus cannot see DRC. Passing Step on P004 means the Boolean is right, not that GDS is clean.

## Tap cells, well ties, and decap

Chapter: Layout & signoff

This page is “Tap cells, well ties, and decap”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: DRC: tap spacing. Or silicon latch-up after a pad event. IR drop on a quiet block.

Why it happens: Wells/substrate not tied at the PDK pitch. No decap under the power straps. You turned tap insertion off to “save area.”

What you change: Leave `FP_PDN` / tapcell / decap insertion at OpenLane defaults. Never place analog-ish I/O without the PDK clamp cells.

More detail: Tap cells are not in your Verilog. If Magic complains about `nwell.t` / `pwell.t`, the floorplan is too tight or insertion was disabled.

## Placement congestion and unroutable nets

Chapter: Layout & signoff

This page is “Placement congestion and unroutable nets”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: Global route overflow, DRC after detailed route, or OpenROAD gives up.

Why it happens: Utilization too high. A 32-bit combo cloud in a tiny DIEAREA. Flattened hierarchy exploding local density.

What you change: Drop `FP_CORE_UTIL`. Grow DIEAREA. Pipeline the cloud (P054). Do not flatten a RF + ALU + UART into one always block.

More detail: A 2×2 MAC cartoon (P059) already wants room. A 16×16 does not belong on a TinyTapeout tile.

## LVS pin mismatch

Chapter: Layout & signoff

This page is “LVS pin mismatch”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: Netgen LVS fails on pin names or `inout` vs `output`.

Why it happens: OpenLane `DESIGN_NAME` / port list does not match `rtl.v`. TB-only nets leaked into the layout. Tristate pad vs output.

What you change: `config.json` DESIGN_NAME=`dut`. Ports on the DUT are the only pins. P094 is the tri-state pad — LVS cares.

More detail: Hierarchy vs flatten changes pin names. Pick one in the OpenLane config and keep it.

## Tri-state pads and output-enable

Chapter: Layout & signoff

This page is “Tri-state pads and output-enable”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: Bus fight on a shared pin. LVS `inout` vs `output`. Board reads Z as 1.

Why it happens: Two drivers without OE. Verilog `inout` mapped to a CMOS pad without the PDK bidirectional cell.

What you change: P094: registered data + OE. Only one driver when OE=1. Pull on the board when OE=0. Never `assign bus = en ? d : 1'bz` into a TinyTapeout output-only pin.

More detail: Most TT pins are unidirectional. If you need Z, you need the right pad cell *and* a wrapper that the LVS netlist still understands.

## Scan, BIST, and JTAG (DFT)

Chapter: Layout & signoff

This page is “Scan, BIST, and JTAG (DFT)”. It is not a new puzzle to code. It is a “something went wrong” story.

The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.

What you notice: Production test cannot shift the chain, or SE=1 in functional mode dumps secrets.

Why it happens: Forgot the scan-enable pin (tie 0 on TinyTapeout). Hold on the chain. BIST never seeded.

What you change: P064 mux-D scan flop. `set_case_analysis 0 se` for functional STA. P099 is a March-C cartoon. P098 is a TAP toy, not IEEE-complete.

More detail: NVIDIA’s DFT is this idea at reticle scale: full scan, MBIST, IJTAG. The category is the same.

## FIFO, valid/ready, and skid

Chapter: SoC, CPU, TPU

This page is “FIFO, valid/ready, and skid”. It is not a new puzzle to code. It is a “something went wrong” story.

Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.

What you notice: Overflow, underflow, or a cycle of data dropped when ready falls.

Why it happens: Writing when full, reading when empty, or not registering ready (combinational ready loops through the source).

What you change: Sync FIFO P026. Valid/ready skid P032. Same-cycle wr&rd must be in the spec (P026 allows it when not empty/full).

More detail: AXI-Lite (P034) is the same handshake with more channels. Get skid right before you grow a bus.

## Valid/ready deadlock

Chapter: SoC, CPU, TPU

This page is “Valid/ready deadlock”. It is not a new puzzle to code. It is a “something went wrong” story.

Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.

What you notice: Both ends wait. Sim hangs. Wave: valid=1, ready=0 forever.

Why it happens: Combinational ready depending on downstream valid which depends on upstream ready. Or a FIFO that cannot accept when it can pop.

What you change: Register at least one side (skid P032). Ready may fall; valid must hold data until a handshake (`valid && ready`).

More detail: A deadlock will not `$fatal` — it just never makes progress. Watch the handshake on Step, not only the payload.

## UART, baud, and the pad flop

Chapter: SoC, CPU, TPU

This page is “UART, baud, and the pad flop”. It is not a new puzzle to code. It is a “something went wrong” story.

Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.

What you notice: Scope shows noise, wrong baud, or a missing start bit. Wafer looks fine.

Why it happens: Lab UART is 1 bit per clock. Real silicon needs a baud tick (P022) and a flop at the pad (P078) so output delay is defined.

What you change: P021 TX + P093 RX in the lab. Put P022 in front on a board. Do not STA `tx` as a clock.

More detail: Wafer’s PicoSoC prints HELLO by pulsing `uart_stb` with a byte. That is a character stream, not 8N1 on a pin. P021 is the pin.

## Tiny CPU and MMIO map

Chapter: SoC, CPU, TPU

This page is “Tiny CPU and MMIO map”. It is not a new puzzle to code. It is a “something went wrong” story.

Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.

What you notice: HELLO never appears, GPIO stays 0, jumps ignored.

Why it happens: Decode slices do not match the ROM packing. PC increment races a load. MMIO address decode overlaps.

What you change: P049 decode must match P029 ROM. P048 PC with if/else. P023/P024 GPIO at a unique address. P052 is the bring-up stub: `'A'` then `0xA5`.

More detail: Start with P052 (4 states, no ISA) if P051’s ROM packing fights you. Same pads, smaller contract.

## Weight-stationary PE and 2×2 MXU cartoon

Chapter: SoC, CPU, TPU

This page is “Weight-stationary PE and 2×2 MXU cartoon”. It is not a new puzzle to code. It is a “something went wrong” story.

Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.

What you notice: Wrong psum, MAC on the load cycle, overflow.

Why it happens: Load and compute in the same cycle. Unsigned compare on signed data. Expecting a full systolic add from a wrapper that only multiplies.

What you change: P057: load_w captures weight, next cycle MAC. Chain `a_out` east and `psum_out` south for a real array. P058 ReLU is an MSB test. P059 is pedagogy, not a TPU.

More detail: Google’s MXU is this PE on a grid with quantization and a host RISC. You will not fit 256×256 on TinyTapeout. You might fit 2×2 int8.

## Isolation clamps and lockstep

Chapter: SoC, CPU, TPU

This page is “Isolation clamps and lockstep”. It is not a new puzzle to code. It is a “something went wrong” story.

Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.

What you notice: X when a domain is off, or a silent SEU in a flop.

Why it happens: No isolation on a crossing. Sim never flips one of two lockstep flops — PASS is not radiation proof.

What you change: P097 clamps when iso=1. P090 lockstep detects; P095 TMR votes. Place duplicated flops apart (not automatic in OpenLane).

More detail: A16 / 18A backside power is a PDN story, not an RTL one. Your Verilog still needs iso/retention *cells* from the PDK.

## TinyTapeout pin map and wrapper

Chapter: Bring-up

This page is “TinyTapeout pin map and wrapper”. It is not a new puzzle to code. It is a “something went wrong” story.

The chip is real now. You poke pins and see if the lights match the film you already trusted.

What you notice: GDS is fine, the demo board does nothing. Or OpenLane wrapper ports do not match.

Why it happens: DUT ports are `led/tx` but the TT template expects `ui_in` / `uo_out` / `uio_*` / `ena` / `clk` / `rst_n`.

What you change: P073/P074 style mux onto `uo_out`. Keep `dut` for Wafer; add a thin wrapper only for the TT repo. Do not rename ports inside the Boolean just to match the board.

More detail: Wafer elaborates `module dut`. TinyTapeout elaborates their top. Both can wrap the same core. The pin map is a contract, like I/O REL.

## Dead chip on the board

Chapter: Bring-up

This page is “Dead chip on the board”. It is not a new puzzle to code. It is a “something went wrong” story.

The chip is real now. You poke pins and see if the lights match the film you already trusted.

What you notice: Nothing toggles. No UART. Testers think the lot is bad.

Why it happens: Board rst polarity, clock not reaching the tile, swapped pads, firmware ignoring `ready`.

What you change: Harden P100 first: LED counter + ID `0xA5` + parity. If that is dead, do not debug a CPU. Then grow UART P021.

More detail: NVIDIA’s first ATE pattern is the same idea: a toggling pin and a known ID. Scale differs; the category does not.

## Same RTL, many nanometers

Chapter: Bring-up

This page is “Same RTL, many nanometers”. It is not a new puzzle to code. It is a “something went wrong” story.

The chip is real now. You poke pins and see if the lights match the film you already trusted.

What you notice: “Will this run on 2 nm?” asked of a counter.

Why it happens: Confusing a foundry node with an ISA. The Verilog never named 130 nm.

What you change: Beginner GDS is SKY130 / IHP130 / GF180 via TinyTapeout. Industry retarget: swap Liberty/LEF (NDA) and re-STA. Add flops if setup fails.

More detail: September 2026: TSMC N2 is in HVM, N2P is ramping (phones), N3 is still the volume AI node, A16 is process-ready with product volume weighted to 2027. You cannot download those PDKs.

More detail: What does not port: `clk & en`, FF-as-SRAM, one-rail UPF, a 16×16 combo mul at GHz, 3.3 V GPIO cells.

## How this maps to NVIDIA and Google

Chapter: Bring-up

This page is “How this maps to NVIDIA and Google”. It is not a new puzzle to code. It is a “something went wrong” story.

The chip is real now. You poke pins and see if the lights match the film you already trusted.

What you notice: The lab feels unrelated to a GPU/TPU tape-out.

Why it happens: Tool names differ (Fusion vs Yosys). The stages do not.

What you change: Walk P100 through the 15-stage pipeline. The company version is VCS + Fusion/Innovus + PrimeTime + Calibre + CoWoS on N3/N2.

More detail: NVIDIA: CUDA/PTX arch → SV RTL → UVM/emulation → Fusion/Innovus → TSMC (Blackwell-class often cited on N4P, later N3/A16) → CoWoS + HBM → ATE then CUDA.

More detail: Google TPU: systolic MXU (our P057 cell) → same digital flow → TSMC N5/N3-class → pod. Packaging, not the PE equation, is the expensive part.

More detail: This app does not contain those PDKs. It contains the RTL, the TB idea, and the checklist.

## Verilog is wires, not a program

Chapter: HDL lessons

This page is “Verilog is wires, not a program”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: The module was written like a function that returns when it is done.

Why it happens: Line order is not time. Synthesis builds every line as hardware that exists together.

What you change: Name ports, then say which outputs are combo and which wait for a clock. Read learn/lessons/verilog/01-wires-not-programs.md.

More detail: A bit is 0 or 1. N bits hold 0 … 2^N − 1. There is no return value.

More detail: The ALU lab is the combo picture. Blink is the clock picture. Their sources were not changed.

## Modules, ports, wires, and regs

Chapter: HDL lessons

This page is “Modules, ports, wires, and regs”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A reg was treated as a flip-flop, or a width was guessed.

Why it happens: reg only means a procedure assigns it. A flop is reg plus <= inside always @(posedge clk). 8'd255 is 8 bits; a bare 255 is not.

What you change: Write ANSI ports and sized literals. Lesson sheets: learn/lessons/examples/and2.v. Notes: verilog/02 and verilog/03.

More detail: input [7:0] a is 0 to 255. assign drives a wire. A reg in always @(*) is still combinational, which is why ALU y is not a flop.

## assign, if, and case

Chapter: HDL lessons

This page is “assign, if, and case”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: Yosys would infer a latch, or y never matches the truth table.

Why it happens: assign is a Boolean equation. case without a value on every path remembers the old one.

What you change: Give every combo output a default. The ALU lab already has default. Sheet: learn/lessons/examples/mux2.v.

More detail: y = s ? d1 : d0 is a 2-to-1 mux. AND is &. Do not write assign q = ~q.

More detail: Full notes: learn/lessons/verilog/04-assign.md and 06-if-and-case.md.

## always, blocking =, and nonblocking <=

Chapter: HDL lessons

This page is “always, blocking =, and nonblocking <=”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A shift register moved every stage in one clock, or a jump never won.

Why it happens: = is visible to the next line now. <= samples every right-hand side first. Two NBAs to one reg: the last one wins.

What you change: Clocked state uses <= only, with if/else so only one write fires. Notes: learn/lessons/verilog/05-always-and-nba.md.

More detail: Bad: if (load) pc <= tgt; pc <= pc + 1. The increment always wins. Write else on the increment.

More detail: Step blink. led changes after the edge. PicoSoC uses the same rule for pc. Neither file was edited.

## Flip-flops, reset, and state machines

Chapter: HDL lessons

This page is “Flip-flops, reset, and state machines”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: q stays X, or a controller skips a step.

Why it happens: Flops power up unknown until reset. Next state is a function of state and inputs, stored on posedge.

What you change: Reset every architectural reg. Blink is the counter. UART is the long FSM. A two-state sheet is learn/lessons/examples/moore_go.v.

More detail: On each rising edge, if rst then q is 0, else q is the next value. The old value is what you read during the edge.

More detail: Notes: learn/lessons/verilog/07-flip-flops.md and 08-state-machines.md. Enable form, not a gated clock: learn/lessons/examples/dff_en.v.

## Memories and testbenches

Chapter: HDL lessons

This page is “Memories and testbenches”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A testbench was pasted into Wafer, or a memory was expected to be a port.

Why it happens: reg [7:0] mem [0:63] is internal storage. #delay and $dumpfile are Icarus. Wafer’s toolbar is the testbench.

What you change: Use Reset / Step / probe here. Run iverilog only outside the browser. Notes: verilog/09-memories.md and 10-testbenches.md.

More detail: PicoSoC already has imem, dmem, and the register file. Leave the boot ROM in place. initial is how the lab loads it. Synthesis drops initial.

## SystemVerilog: logic, always_ff, types

Chapter: HDL lessons

This page is “SystemVerilog: logic, always_ff, types”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: Elaborate failed on logic, always_ff, enum, or struct.

Why it happens: Those words are IEEE 1800. This simulator is a Verilog-2001 subset on purpose.

What you change: Keep SV in Verilator or Icarus. The same flop in Verilog is dff_en.v or the blink lab. Read learn/lessons/systemverilog/01 through 03.

More detail: always_ff is a clocked process. always_comb is combo with an automatic sensitivity list. enum names states. A packed struct is still just bits.

More detail: sv_dff.sv is the not-Wafer sheet. Do not replace the blink source with it.

## Packages, interfaces, generate, assertions

Chapter: HDL lessons

This page is “Packages, interfaces, generate, assertions”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A Wishbone interface, generate for-loop, or assert property was pasted into the lab.

Why it happens: Wafer does not parse package, interface, generate, or assertions.

What you change: The Wishbone lab already shows cyc, we, addr, and data as plain ports. Assertions in this app are the Learn Submit check, not SVA.

More detail: generate copies hardware before time starts. A for loop in initial is simulation only. Do not wrap L01’s vector AND in generate.

More detail: Notes: learn/lessons/systemverilog/04-packages-and-interfaces.md, 05-generate.md, 06-assertions.md.

## HDL coding rules

Chapter: HDL lessons

This page is “HDL coding rules”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: The wave matches a test once and fails synthesis, or two blocks drive the same net.

Why it happens: Gated clocks, missing defaults, two writers, or initial treated as hardware.

What you change: One clock, data enables, one writer, default on every combo path, <= on flops. Checklist: learn/lessons/hdl-coding/07-checklist.md.

More detail: Contract first (I, O, REL). Do not AND the clock with an enable. Split next-state combo from the register when the block grows.

More detail: Simulation-only: initial, #delay, $display. PicoSoC’s initial boots the lesson; it is not metal. The five labs were not rewritten for these rules.

