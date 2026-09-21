# Week 1 — Introduction to physical design automation

**Lectures:** L1 Introduction · L2 Design representation · L3–L4 Design styles · L5–L6 PD automation  
**Video:** [L1 Introduction](https://www.youtube.com/watch?v=lRpt1fCHd8Y)

## WHY this week exists

RTL (what Wafer simulates) is a **logical** object. A foundry needs a
**geometric** object: rectangles on mask layers. Physical design is the
translation. Automation exists because a 10-million-gate chip cannot be
drawn by hand.

## L1 — The digital design process

Moore’s observation (transistors/chip doubling) is why CAD is mandatory:
design complexity grew faster than designer headcount.

A chip is specified at three views (Gajski–Kuhn **Y-chart**):

| View | What you write | Example |
|---|---|---|
| **Behavioural** | function over time | `always @(posedge clk) q <= d;` |
| **Structural** | instances + nets | `and g1(y, a, b);` |
| **Physical** | geometry on layers | metal-1 rectangle at (x,y) |

Each view has three **abstractions**: system / register-transfer / circuit.
Moving *down* the Y-chart is synthesis; moving *around* it is the same
design at a different view.

**HDL** (Verilog / VHDL) captures behavioural + structural. Physical is
LEF/DEF/GDS — not HDL.

## L2 — Design representation

Three netlist models you will see in every algorithm later:

1. **Graph** — edge connects exactly two vertices. Fine for 2-pin nets.
2. **Hypergraph** — a *net* is a hyperedge spanning k pins. This is the
   real netlist. Cut size of a hyperedge is 1 if it spans ≥2 blocks,
   else 0 (or a more refined *k-1* metric).
3. **Layout** — rectangles tagged with a layer (poly, diff, metal, via).

**FAIL:** treating a 32-bit bus as 32 independent 2-pin graphs undercounts
congestion. Global routers work on hypergraphs (or Steiner trees on them).

## L3–L4 — Design styles

Physical design steps **change with the style**.

| Style | Who draws transistors? | Routing | When you use it |
|---|---|---|---|
| **Full custom** | you, polygon by polygon | any | SRAM bitcell, analog, I/O |
| **Standard cell** | library (INV_X1, NAND2_X1, DFF) | over-the-cell, on a row grid | almost all digital ASIC |
| **Gate array / sea-of-gates** | prefabricated transistors, you only metal | channels or OTC | older / structured ASIC |
| **FPGA** | LUTs + interconnect already there | bitstream, not GDS | your prototype |
| **PLA / FPGA fabric on ASIC** | regular array | highly constrained | control logic, small ROMs |

**WHY standard cell dominates digital:** the library gives Liberty
timing + LEF abstracts, so place-and-route is a *row packing* problem
instead of a polygon problem.

**WAFER:** every Pxxx DUT is a standard-cell candidate. Full-custom is
out of scope for TinyTapeout digital tiles.

FPGA is *not* “no physical design” — it is physical design done once by
the FPGA vendor. Your job is packing, placement, routing *of LUTs onto
an existing layout*.

## L5–L6 — The physical design automation flow

Classic ordered flow taught in the course (still the skeleton of
OpenLane):

```
Partition → Floorplan → Pin assign → Place → CTS → Global route
        → Detailed route → Compaction / DRC → Tape-out
```

Modern tools iterate (physical synthesis, timing-driven place/route).
Week 7 is that feedback. The ordered list is how you *think*.

Objectives, usually a weighted sum:

- total wirelength (HPWL is the cheap proxy)
- routing congestion
- delay on timing-critical nets
- clock skew
- power (wire cap + buffer count)
- area / utilisation

All of these except “area of a rectangle” are **NP-hard**. CAD = heuristics
with good average-case behaviour and a cost function you can explain.

**CLK:** there is no clock yet in week 1. After placement, every flip-flop
is a *sink* that CTS (week 5) must reach.

**FAIL:** running detailed route before the floorplan is stable. Channel
capacity is fixed by the floorplan; a bad floorplan cannot be routed
around.

## Exam-style

1. Draw the Y-chart and place “Verilog RTL”, “gate netlist”, “GDS” on it.
2. Why is a netlist a hypergraph, not a graph?
3. Name four design styles and one physical-design consequence of each.
4. List the PD steps in order and name the primary cost of each.

## WAFER

- [tapeout/04-pipeline.md](../tapeout/04-pipeline.md) is this week in
  tool names (Yosys, RePLace, TritonCTS, TritonRoute, Magic).
- Open **Tape-out → P001** in the app: combo cell, no CTS. Then **P100**:
  sequential, needs a clock tree when you leave the browser.
