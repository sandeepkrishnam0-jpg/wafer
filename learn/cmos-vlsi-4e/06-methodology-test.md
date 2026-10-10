# Chapters 14–15 — Design methodology and test

## 14. Methodology

The book’s flow and an OpenROAD flow are the same shape:

```
spec → RTL → sim → synth → place → CTS → route → STA → DRC/LVS → GDS
```

| Step | What “done” means | Where in Wafer |
|---|---|---|
| Spec | I, O, REL written down | problem statement |
| RTL | synthesizable, no accidental latch | editor |
| Sim | vectors match a golden | **Submit** |
| Lint | widths, undriven nets | parser error on Submit |
| Constraints | `create_clock` | tape-out `sdc.tcl` |
| P&R | OpenROAD / Innovus | tape-out pipeline, not the judge |
| STA | setup and hold, slow and fast | OpenSTA, after SPEF |
| DRC/LVS | polygons match rules and the netlist | Magic / Netgen |

**Synthesis** maps `+` and `case` onto library cells. A `case` with no default becomes a latch and will not pass a serious lint run.

**Peer review checklist** (what a teammate should mark up):

1. Is reset sync or async, and does the TB match?
2. Is the clock ever gated with a raw AND?
3. Does every `case` have a default?
4. Are multi-bit CDC paths a handshake, not N synchronizers?
5. Does the test check the output, or only `$display` a pass string?

## 15. Test

Stuck-at: each net can be stuck 0 or stuck 1. For n nets, 2n single faults, then collapse equivalents.

You cannot shift a state into a million flops from the pins. **Scan** makes the flops a shift register.

**Mux-D scan flop** [C15-001](rtl/C15-001.v):

- `se=1`: `q <= si` (shift)
- `se=0`: `q <= d` (capture)
- one functional clock between shift-in and shift-out

**Parity** [C15-002](rtl/C15-002.v) detects, does not locate. **Sticky latch** [C15-003](rtl/C15-003.v) remembers a one-cycle pulse until reset.

**FAIL:** 100% stuck-at coverage does not test a RAM. Memories use march algorithms. Scan hold time is the usual post-CTS failure because the scan path is flop-to-flop with almost no logic.

## Solutions

Every `rtl/C*.v` file is a solution. In the app, **Solution** loads that text into the editor. Read it after a failed Submit, not before the first attempt.
