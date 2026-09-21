# Weeks 11–12 — Low-power design · course recap

**Lectures:** L58 Low-power VLSI · L59 Techniques to reduce power · L60–L61 Gate-level · L62 Other techniques · L63 Algorithmic level · L64 Summarisation

Power is a *physical-design* problem because most of the capacitance
you switch is **wires and clock**. The lectures climb the abstraction
ladder: physics → gates → architecture → algorithm.

---

## L58 — Where power goes

CMOS power:

\[
P = \underbrace{\alpha\,C\,V_{DD}^2\,f}_{\text{dynamic}}+\underbrace{P_{sc}}_{\text{short-circuit}}+\underbrace{I_{\mathrm{leak}}V_{DD}}_{\text{static}}
\]

| Term | When | Knob |
|---|---|---|
| Dynamic | charging load cap, \(\alpha\) = activity (0–1) | \(V_{DD}\) (quadratic), \(C\) (wire, gate), \(f\), \(\alpha\) |
| Short-circuit | both n and p on during the edge | slew, \(V_{DD}\) |
| Leakage | always: subthreshold, gate oxide, junction | \(V_t\), stack, power-gate, temperature |

On 130 nm (TinyTapeout) dynamic still wins for a running chip. On N3,
leakage and memory static are first-class. The *formula* does not
change; the dominant term does.

Clock is often 30–50% of dynamic: it has \(\alpha\approx 1\) and huge
\(C\).

---

## L59 — General knobs (any level)

1. **Drop \(V_{DD}\).** Quadratic. Limited by setup at that corner and
   by memory \(V_{\min}\).
2. **Drop \(C\).** Smaller cells, shorter wires (that is *placement*),
   fewer buffers, less fanout.
3. **Drop \(f\).** Slow the clock where you can (DVFS).
4. **Drop \(\alpha\).** Do not toggle things that do not produce
   architectural work (gating, encoding, operand isolation).

---

## L60–L61 — Gate-level techniques

- **Clock gating.** The *legal* cell is a latch + AND (or a library
  `CLKGATE`): latch the enable on the inactive clock phase, then gate.
  `assign gclk = clk & en` is **illegal** — `en` falling near posedge
  glitches the clock, and STA/CTS will not save you. **P041.**
- **Operand isolation.** Hold the inputs of a heavy block (multiplier)
  at a frozen value when the result is not used, so internal \(\alpha\)
  collapses.
- **FSM encoding.** Gray for a long counter-like state chain (one bit
  toggles). One-hot for sparse, fast decode (more flops, maybe more
  clock power).
- **Guard / precomputation.** Extra AND on a block’s inputs using an
  enable that is ready a cycle early.
- **Multi-Vt, gate length bias.** HVT leak-less cells on non-critical
  paths (ties to week 7 sizing).
- **Pin swapping / phase assignment.** Swap equivalent inputs so the
  late / high-activity net sees the inner stack transistor (less
  switched cap). Tiny, free, CAD does it.

**CLK:** clock gating *reduces* CTS load on that branch but *adds* an
enable-timing path (enable must be stable before the latch closes).
SDC: `set_clock_gating_check`.

**FAIL:** gating a clock that also feeds an async reset synchroniser;
or gating so hard that a DFT scan shift cannot proceed (`se` must
force clocks on).

---

## L62 — Architecture-level

- **Parallelism vs voltage:** two slow ALUs at half \(V_{DD}\) can beat
  one fast ALU on energy, at the cost of area. The classic Chandrakasan
  argument.
- **Pipelining:** shorter \(\Delta_{\max}\) → you can drop \(V_{DD}\)
  at the same throughput. Extra flop power vs square-law voltage win.
- **Memory hierarchy / operand reuse:** a TPU PE (P057) that keeps a
  weight stationary is a *power* optimisation (less SRAM traffic), not
  just a throughput one.
- **Power domains / power gating (sleep transistors).** A block’s
  \(V_{DD}\) is cut. Needs isolation cells on every crossing (or you
  leak a floating-X into the live domain) and retention flops if state
  must survive. Isolation is a physical-design object (always-on
  buffer, special rail).

---

## L63 — Algorithmic level

The cheapest joule is the one you never compute.

- Strength reduction (shift-add vs general mul) 
- Bit-width trimming / saturating arithmetic (ReLU in P058 is also a
  bit-width story)
- Approximate / skip-if-zero (sparse GEMM)
- Encoding of off-chip traffic (transition signalling, bus invert)
- Clocked at the data rate, not a 10× oversampled rate (UART P021:
  do not run the whole SoC at the bit clock if a strobe will do)

**WHY this is in a *physical design* course:** algorithmic \(\alpha\)
and bit-width become capacitance and toggle in the placed netlist.
A 32-bit always-on multiplier next to a 4-bit one is a floorplan +
power-grid + IR problem, not just an RTL one.

---

## L64 — Course recap (one page)

| Week | Idea | Named algorithms / objects |
|---|---|---|
| 1 | Y-chart, styles, PD flow | standard cell vs full custom |
| 2 | Where blocks and cells go | KL, FM, Polish SA, HPWL, TimberWolf, quadratic |
| 3 | Paths on a grid, then coarse | Lee, Hadlock, Soukup, Mikami–Tabuchi, Hightower, Steiner |
| 4 | Tracks in a channel; clocks are special | left-edge, dogleg, HCG/VCG, skew |
| 5 | Build the clock and the power grid | H-tree, MMM, DME, mesh, IR, EM |
| 6 | Prove \(T\) without vectors | AAT/RAT/slack, false path, TDP |
| 7 | Edit the netlist seeing geometry | sizing, van Ginneken, clone, retime |
| 8 | Wires are RC; rectangles have rules | Elmore, λ-DRC, constraint-graph compaction |
| 9 | Abstract defects | stuck-at, bridging, stuck-open, fault sim |
| 10 | Generate tests; change RTL to help | D-alg, PODEM, scan, JTAG, LFSR, MISR |
| 11–12 | \(P=\alpha C V^2 f\) | ICG, DVFS, parallel-and-voltage, power gating |

The last slide of the course is also the Wafer tape-out pipeline:
you cannot skip STA, DRC, or test and call a GDS a chip.

**WAFER:**

- Power: P041 (legal ICG), P057 (array activity), P021 (don’t overclock).
- Recap: [tapeout/04-pipeline.md](../tapeout/04-pipeline.md) + this
  folder’s [algorithms.md](algorithms.md).

## Exam-style

1. Write \(P\) and name the knob that enters quadratically.
2. Draw a *legal* integrated clock-gating cell vs `clk & en`. Why does
   the AND fail?
3. How can adding pipeline stages *reduce* energy at fixed throughput?
4. What isolation cell problem appears when you power-gate a block?
5. Recite the PD flow from partition to GDS and say where STA runs.
