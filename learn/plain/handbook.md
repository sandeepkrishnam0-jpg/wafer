# Handbook — plain-language pages

Bug stories say what you notice, why it happens, and what you change. HDL lessons are spoken walkthroughs of the same examples, from the wires through signoff. The labs themselves are not rewritten.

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

What you change: Name the wires, then say which outputs change now and which wait for a clock. The ALU lab is the first. Blink is the second. Do not edit either file.

More detail: Sit with me. We are not writing a program that finishes and returns. We are naming wires. A bit is only 0 or 1. Eight bits are a whole number from 0 to 255, because 2^8 - 1 is 255.

More detail: Say an AND out loud: y is 1 only when a is 1 and b is 1. If a is 1 and b is 0, y is 0 in the same instant. No clock. That cloud of gates is what the ALU lab already is. Open it and poke op, a, and b.

More detail: Blink is the other half. led does not change when you look at it. It changes after the clock rises, and it remembers. A SoC is both: the ALU decides, the flops remember, the bus connects them.

More detail: On the way to a chip, synthesis keeps the AND and the flop and throws away comments. Place-and-route gives them metal. Signoff asks whether the value still arrives before the next clock. If you wrote this like C, the gates will not match the story you told.

## Modules, ports, wires, and regs

Chapter: HDL lessons

This page is “Modules, ports, wires, and regs”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A reg was treated as a flip-flop, or a width was guessed.

Why it happens: reg only means a procedure assigns it. A flop is a reg assigned with <= inside always @(posedge clk). 8'd255 is 8 bits. A bare 255 is not a width.

What you change: Write the pins first, with a size on every number. The ALU already uses 8-bit a, b, and y. Leave that file. A blank AND is learn/lessons/examples/and2.v.

More detail: A module is a box. Ports are the pins. Say each pin: input a, input b, output y. Inside, a wire is a connection. It does not remember. A reg is a name you assign from always. It remembers only if the assignment is <= on posedge clk.

More detail: Write numbers with a width. 1'b1 is one bit. 8'hA5 is eight bits, hex A5, which is 165 in decimal. A bare 255 can be wider than the wire you meant and get cut off in silence.

More detail: Look at the ALU. y is declared reg, and it is not a flip-flop, because the always is @(*). It recomputes when op, a, or b changes. The professional habit is: the word reg does not mean memory. The clock does.

More detail: At signoff nobody grades the word reg. They check that every pin you promised is still the same width after synthesis. An 8-bit value quietly chopped to 4 bits is how a SoC boots in simulation and wraps on silicon.

## assign, if, and case

Chapter: HDL lessons

This page is “assign, if, and case”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: The output matched one test and then stuck, or a case forgot an opcode.

Why it happens: assign is a Boolean equation that updates immediately. A case that misses a path remembers the old value. That memory has no clock. It is a latch.

What you change: Assign every combo output on every path. The ALU already has default: y = a. Do not delete it. A small mux you may paste is learn/lessons/examples/mux2.v.

More detail: Say the mux out loud. s chooses. If s is 1, y copies d1. If s is 0, y copies d0. That is assign y = s ? d1 : d0. AND is &, OR is |, XOR is ^, NOT is ~.

More detail: Now sit in the ALU. op is 3 bits, so there are 8 opcodes, 0 through 7. You can see add, subtract, AND, OR, XOR, NOT, and shift. Whatever you did not name still exists. default is the honest answer for the rest.

More detail: Try this without editing the file. Set a to 3, b to 1, and op to 0. y becomes 4, and z is 0. Set a and b to 0 with op 0. y is 0 and z is 1. Same moment. You do not need Step, because there is no clock.

More detail: Do not ship a case without default. The latch it infers is level-sensitive, so static timing cannot treat it as a normal flip-flop, and signoff slips. The Lint stage here warns about a missing default. Yosys or Verilator is the real lint. This sketch is the reminder.

## always, blocking =, and nonblocking <=

Chapter: HDL lessons

This page is “always, blocking =, and nonblocking <=”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A jump never happened, or a shifter moved every stage in one clock.

Why it happens: = writes now, so the next line sees the new value. <= lets every right-hand side use the old value, then updates. Two <= to the same reg on one edge: the last one wins.

What you change: Clocked state uses <= only, and if/else so only one write fires. Blink and PicoSoC already do this. Do not edit them.

More detail: Hear the difference. Blocking = hands you the new note before the next sentence. Nonblocking <= means everyone reads the old board, then the new values land together.

More detail: This fails: if (load) pc <= tgt; pc <= pc + 1. Both writes are scheduled, and the +1 is last, so the jump dies. Write else pc <= pc + 1 so only one of them runs.

More detail: Step blink. After reset, led is 00. One Step, it is 01. The add used the old led. PicoSoC uses the same habit for pc: one clocked always, <=, and the jump in an else.

More detail: Teams review this before anyone mentions GDS. A race that one simulator happened to pass becomes a different bit in another simulator, then a bad netlist. Signoff cannot repair an equation that was never the one you meant.

## Flip-flops, reset, and state machines

Chapter: HDL lessons

This page is “Flip-flops, reset, and state machines”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: The wave stays X, or the controller skips a step.

Why it happens: A flop powers up unknown. Reset is the first known write. Next state is a function of this state and the inputs, stored on the rising clock.

What you change: Reset every reg you will read. Blink is the counter. UART is the long machine. A two-state sheet, separate from both, is learn/lessons/examples/moore_go.v.

More detail: Picture a notebook that takes one new number only when the clock rises. If reset is 1 on that edge, write 0. Otherwise write the next value. During the edge you still see the old number. That is why we use <=.

More detail: Blink is that notebook tied to lights. Press Reset, then Step. led walks 00, 01, 02. After 256 clocks an 8-bit counter is 0 again, because 256 mod 256 is 0. Do not rewrite blink.

More detail: A state machine is the same notebook with names. Idle and busy. Input go. The output busy is 1 only in the busy state. UART stretches this across a start bit, eight data bits, and a stop bit. Step it and watch the bit index. Leave uart_tx alone.

More detail: Do not build a clock with clk & en. That pulse gets skinny after routing and fails timing. Write q <= en ? d : q so the clock stays regular. The sheet dff_en.v is that pattern, and it is not the blink file.

More detail: At signoff the clock period is a real number. These labs teach 20 ns. Setup fails when the next-state logic is slower than that. You add a pipeline flop or you slow the clock. You do not delete the reset to make the warning go away.

## Memories and testbenches

Chapter: HDL lessons

This page is “Memories and testbenches”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: A testbench was pasted into the lab, or the program vanished when someone said synthesis.

Why it happens: A memory is an array inside the chip, not a port. #delay and $dumpfile belong to Icarus. This toolbar is the testbench. initial runs here and is dropped by synthesis.

What you change: Use Reset, Step, and the probe. For a VCD, run iverilog outside the browser. PicoSoC already has the memories. Do not delete the boot ROM.

More detail: Say it simply. reg [7:0] mem [0:63] is 64 mailboxes, each holding 0 to 255. The address is the mailbox number. Six address bits pick 64 rows because 2^6 is 64. we decides whether this clock stores the write data.

More detail: PicoSoC already has three: imem for the program, dmem for data, and rf for the registers. Reset, Step, and watch pc_vis. The instruction at that address is ir_vis. That is a SoC small enough to see. The source stays as it is.

More detail: The program is loaded in initial. Hold both truths. Here, initial is how HELLO gets into the ROM so you can watch it. A synthesis tool throws initial away. A real chip needs those bits in a ROM, a bootloader, or a RAM filled from outside.

More detail: A testbench is not silicon. It wiggles a clock with #10 and checks y. Paste that here and the delay does nothing. Keep the chip file and the testbench file apart. Later the testbench is replaced by checks that still pass when routing delays come back from the layout.

## SystemVerilog: logic, always_ff, types

Chapter: HDL lessons

This page is “SystemVerilog: logic, always_ff, types”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: Elaborate failed on logic, always_ff, enum, or struct.

Why it happens: Those are SystemVerilog words. This lab speaks Verilog-2001 on purpose so you can see the event queue.

What you change: Learn the SystemVerilog so you can write it on a SoC team. Simulate that file with Verilator or Icarus. Run blink and dff_en.v here.

More detail: I am going to show you the same flip-flop a SoC team would type, then the Verilog you can run beside me.

More detail: They write logic instead of arguing wire versus reg. They write always_ff @(posedge clk) for the notebook and always_comb for the cloud of gates. If reset is 1, q becomes 0, else q becomes d. Same math as the reset in blink.

More detail: An enum gives states names the compiler checks, such as IDLE, BUSY, and DONE. A packed struct groups valid and data on one bus. It is still just bits. One valid bit above eight data bits is nine bits.

More detail: Do not paste always_ff into this editor. learn/lessons/examples/sv_dff.sv is for Verilator. learn/lessons/examples/dff_en.v is the file this lab runs. Being able to write both, and knowing which tool accepts which, is the job.

More detail: Signoff does not care that you wrote the word logic. It cares that always_ff stayed a flip-flop and always_comb did not grow a latch. Verilator --lint-only is the inexpensive version of that review.

## Packages, interfaces, generate, assertions

Chapter: HDL lessons

This page is “Packages, interfaces, generate, assertions”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: An interface, a generate loop, or an assertion was pasted into the lab.

Why it happens: This simulator does not parse package, interface, generate, or assert property.

What you change: Open the Wishbone lab. cyc, we, addr, and data are the bundle an interface would have wrapped. Leave those ports as they are.

More detail: A package is a shared dictionary of types. An interface is one plug for a whole bus so every block sees the same widths. This browser cannot compile either one. The idea is already on screen: the Wishbone lab is one hallway, those port names, a master, and a GPIO slave.

More detail: generate copies a block before time starts. A loop to 8 builds eight real adders. The same loop inside initial only runs in simulation. Mixing them up is how a netlist explodes. You do not need generate for an 8-bit AND. assign y = a & b already applies to every bit.

More detail: An assertion is a sentence the simulator must keep true. On each rising clock, at most one grant bit may be 1. If two masters are chosen, the run fails. Learn Submit in this app compares your module to a hidden golden. Different tool, same goal.

More detail: The engineer who signs off still wants those sentences in the company repo, run by Verilator or a SystemVerilog simulator, before anyone trusts the GDS. Keep them out of this editor.

## HDL coding rules

Chapter: HDL lessons

This page is “HDL coding rules”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: The wave matched once, then synthesis or another simulator disagreed.

Why it happens: Two writers on one net, a clock made with AND, a missing default, or initial treated as hardware.

What you change: One clock. Enables are data, not a gate on clk. One writer per net. <= on flops. A default on every combo path. The spoken checklist is learn/lessons/hdl-coding/07-checklist.md.

More detail: Write the contract before the code, out loud. Inputs, outputs, and when the output may change. Combinational means now. A flip-flop means the next rising edge.

More detail: One clock in a block you are still learning. q <= en ? d : q keeps that clock clean. clk & en does not survive routing, and signoff will say the pulse vanished.

More detail: Each net has one equation. Do not assign y from a continuous assign and also from an always. Mux the choices in front of a single write.

More detail: When a controller gets long, split it. always @(*) computes the next state. always @(posedge clk) stores it. PicoSoC keeps both jobs in one block, and that is legal. Do not refactor that file as homework.

More detail: Before you call the block ready for synthesis, Step once and point at the wave that proves the contract. Comments, initial, delays, and $display will not be on the die.

## From this RTL to signoff

Chapter: HDL lessons

This page is “From this RTL to signoff”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.

This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.

What you notice: The waves looked right, and it was unclear what else a chip needs.

Why it happens: Simulation checks the story. Signoff checks that the metal still tells that story at a real clock period.

What you change: Keep the labs as they are. Walk Spec, RTL, Sim, Lint, SDC, Synth, P&R, and GDS on the bar. Only Sim is a real simulator. Later stages are teaching sketches, not a foundry file.

More detail: Stay with a block you already trust. Blink is enough. You do not need a bigger CPU to learn the path, and you do not need to edit blink.

More detail: RTL is the words you wrote: flops and an add. Sim is Reset, Step, and your finger on led. If the number is wrong here, stop. Silicon will not invent the right equation.

More detail: Lint looks for a latch, a blocking = on a clock, and an initial you forgot is simulation-only. PicoSoC's boot ROM is that kind of initial. The Lint button explains the file you have open. It is not a full lint tool.

More detail: A constraint file tells timing what on time means. These lessons use a 20 ns clock. Synthesis maps Verilog to gates and drops comments, delays, and usually initial. Place and route draws those gates and the wires between them.

More detail: Static timing asks whether the add finishes before the next tick. If it does not, add a pipeline flip-flop or slow the clock. DRC checks the drawing against the factory spacing rules. LVS checks the drawing still matches the gates.

More detail: The GDS is the file you would send out. Download sketch in this app is text so you can see the cells. It is not a SKY130 file and not a foundry tape. A company flow is the same list with Verilator or a commercial simulator, then synthesis, STA, DRC, LVS, and a real GDS.

More detail: The AND, the mux, the flip-flop, the UART shifter, and PicoSoC are the words those tools compile. Learn to say them plainly. The rest of the job is refusing to sign until the metal still says them.

