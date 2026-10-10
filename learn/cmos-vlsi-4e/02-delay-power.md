# Chapters 4–5 — Delay and power

## 4. Delay

A gate driving a load is an RC:

\[
t_{pd} \approx R_{eq}\, C_{load}
\]

\(R_{eq}\) falls as the transistor gets wider. \(C_{load}\) is the next gates’ input cap **plus wire**.

**Logical effort** (Sutherland, Sproull, Harris — the book’s delay method):

\[
d = gh + p
\]

- \(g\) logical effort (how much worse than an inverter this gate is at driving)
- \(h = C_{out}/C_{in}\) electrical effort
- \(p\) parasitic delay

NAND2 has \(g \approx 4/3\). A 4-input NAND is worse than two NAND2s. Path effort is the product of stage efforts. Best stage effort is about **4** (FO4): each inverter drives 4 copies of itself.

**Inverter chain:** to drive a huge load, use N stages with each about 4× the previous. Delay grows as \(\ln(C_{load}/C_{in})\), not linearly.

**CLK:** Wafer delay is zero. A problem can be logically right and still miss the period after routing. That is an STA problem (see NPTEL week 6 and tape-out `sdc.tcl`), not a judge problem.

**Problems:** [C09-006](rtl/C09-006.v) full adder (carry is the long path), [C09-007](rtl/C09-007.v) 4-bit ripple (delay grows with bits).

**FAIL:** ripple carry on a 32-bit add at 1 GHz. Fix is lookahead/prefix, or a pipeline flop in the middle — an architectural change, not a wider transistor.

## 5. Power

\[
P = \alpha C V_{DD}^2 f + P_{short} + I_{leak} V_{DD}
\]

| Term | When | Knob |
|---|---|---|
| Dynamic | charging C, activity α | \(V_{DD}\) (squared), C, f, α |
| Short-circuit | both n and p on during the edge | slew, VDD |
| Leakage | always | \(V_t\), stack effect, power gates |

Clock is often the largest α=1 net. Gate the **register enable**, or use a latch-based integrated clock gate. Do not write `assign gclk = clk & en`.

**Problem:** [C05-001](rtl/C05-001.v) — the adder result is captured only when `en` is 1. The clock pin stays clean.

**FAIL:** lowering f on a block that still has to meet a fixed throughput. Then you need parallelism or a lower VDD with a shorter logic depth, not a slower clock alone.

Voltage is the expensive knob and the best one. Half VDD is about a quarter of dynamic energy, and about half the speed.
