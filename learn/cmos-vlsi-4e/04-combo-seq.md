# Chapters 9–10 — Combinational and sequential circuits

## 9. Combinational

Static CMOS: pull-up is the **dual** of the pull-down. Series in N becomes parallel in P.

| Gate | Logic | Why it exists |
|---|---|---|
| NAND2 | `~(a & b)` | preferred 2-input gate ([C09-001](rtl/C09-001.v)) |
| NOR2 | `~(a \| b)` | slower rise ([C09-002](rtl/C09-002.v)) |
| AOI21 | `~((a & b) \| c)` | one stage instead of two ([C09-003](rtl/C09-003.v)) |
| OAI21 | `~((a \| b) & c)` | dual ([C09-004](rtl/C09-004.v)) |
| Mux | `sel ? d1 : d0` | data select, never a clock ([C09-005](rtl/C09-005.v)) |
| Majority | carry of a full adder ([C09-008](rtl/C09-008.v)) |
| Parity | XOR tree ([C09-009](rtl/C09-009.v)) |

**Bubble pushing:** invert the inputs and change the gate (De Morgan) so the inverters you already have get absorbed. That is a real PPA move, not a notation trick.

**FAIL:** a `case` without `default` infers a latch. Latches are legal sequential cells; an accidental one is a bug.

## 10. Sequential

A **latch** is transparent while the clock is high. A **flip-flop** samples on the edge (master latch + slave latch).

| Cell | Problem | Contract |
|---|---|---|
| D flop | [C10-001](rtl/C10-001.v) | `q <= d` on posedge |
| Sync reset | [C10-002](rtl/C10-002.v) | reset waits for the clock |
| Async reset | [C10-003](rtl/C10-003.v) | reset wins immediately; release it cleanly |
| Clock enable | [C10-004](rtl/C10-004.v) | feedback mux, clock stays clean |
| Toggle | [C10-005](rtl/C10-005.v) | `q <= ~q` when t=1 |
| Shifter | [C10-006](rtl/C10-006.v) | scan chain shape |
| Counter | [C10-007](rtl/C10-007.v) | incrementer + register |
| 2FF sync | [C10-008](rtl/C10-008.v) | two edges of the *destination* clock |

**Setup:** data must be stable for \(t_{su}\) before the edge.
**Hold:** data must stay stable for \(t_h\) after the edge.
**Skew** between launch and capture eats setup or hold. Hold does not contain the period — slowing the clock does not fix it.

**FAIL:** `assign gclk = clk & en`. The enable can fall next to the edge and emit a runt pulse. Use [C10-004](rtl/C10-004.v) or a library ICG (latch the enable on the inactive phase, then gate).

**Peer check:** draw one posedge. Mark what `q` was, what it becomes, and whether `rst` was sampled or async.
