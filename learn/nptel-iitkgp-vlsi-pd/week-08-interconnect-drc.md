# Week 8 — Interconnect modeling, DRC, layout compaction

**Lectures:** L43–L44 Interconnect modeling · L45 Design rule check · L46–L47 Layout compaction

Up through week 7 a wire was “a delay number”. This week it becomes an
**RC (sometimes RLC) object**, and the rectangles must obey the foundry.

---

## L43–L44 — Interconnect modeling

Gate delay used to dominate. Below ~0.25 µm (and certainly at 130 nm
and below) **wire delay and wire energy** dominate on global nets.

### Lumped C

All capacitance of the net hangs at the driver output. Delay \(\approx
R_{driver} C_{total}\). OK for *short* local nets. Ignores distributed
resistance of the wire.

### Lumped RC

A single R in series with a single C. Better, still coarse.

### Distributed RC / π-model

A wire segment is a ladder of \(r\Delta x\), \(c\Delta x\). The
**Elmore delay** from root to node \(i\) on an RC tree:

\[
T_{D}(i)=\sum_{k\in path(i)} R_k \cdot C_{downstream}(k)
\]

Closed form, monotone, the workhorse of CTS and buffer insertion.
Not the 50% threshold delay exactly (it is a first-moment bound) but
the ranking of trees is right.

**π-model** used in Liberty / SPEF: each segment as \(C/2\) — \(R\) —
\(C/2\). Concatenate along the tree.

### Transmission line (RLC)

When the rise time is comparable to the time-of-flight
(\(L/c_\mathrm{prop}\)) you need inductance: rings, overshoot,
reflections. On-chip this is a *global* / clock / wide-bus problem at
leading-edge nodes. SKY130 student tiles: RC is enough.

**Rules of thumb the course wants:**

- unbuffered delay \(\propto L^2\) (both R and C grow with L)
- optimally buffered delay \(\propto L\)
- delay through a tree ≠ delay through the same length of trunk
  (Elmore sees downstream cap)

**CLK:** clock trees are sized so that Elmore delays to sinks match
(DME, week 5). Data nets usually get a π-model per SPEF segment after
route, then STA.

**FAIL:** STA before extraction uses a virtual-RC estimate. A net that
looked fine pre-route can fail post-route because the real detour
doubled L. Always close timing on **post-route SPEF**.

---

## L45 — Design rule check (DRC)

The foundry cannot print arbitrary rectangles. **Design rules** are the
contract.

### λ-based (Mead–Conway / MOSIS) — what the lectures use

\(\lambda\) = half the minimum drawn gate length. A 5 µm process →
\(\lambda=2.5\) µm. Scalable: shrink \(\lambda\), keep the same
multiples.

Typical MOSIS-style numbers (memorise the *kinds*, not a particular
process):

| Rule | Example |
|---|---|
| **Width** | poly 2λ, diffusion 3λ, metal1 3λ |
| **Spacing** | same-layer metal 3λ, metal2 often 4λ |
| **Enclosure** | metal around a contact, poly overlap of diffusion |
| **Overlap / extension** | gate overlap of active so the channel is fully gated |
| **Via / contact** | size 2λ×2λ, spacing 3–4λ, stack rules |
| **Antenna** | ratio of metal area to gate area during processing |

Deep submicron adds **absolute** (nm) rules, width-dependent spacing,
via-on-via forbidden, colouring (double patterning), EUV stochastics.
SKY130’s Magic/KLayout decks are this family. The *idea* is still
width / space / enclosure / overlap.

**WHY DRC exists:** too-narrow wires break or overheat; too-close wires
short; a poly that does not cover diffusion grows a parasitic
transistor; a contact off the metal is an open.

**Conservative vs aggressive:** bigger numbers → yield up, area/delay
down. Student kits are conservative on purpose.

**WAFER:** handbook article *OpenLane DRC*. Magic `drc.report` after
route. Antenna is the one students miss: a long metal1 connected to a
gate during fab collects charge and punches the oxide; the fix is an
antenna diode or a jump to a higher metal.

LVS (layout vs schematic) is the sibling check: every drawn device and
net must match the netlist. Netgen in OpenLane. The course touches
this as “visual inspection + DRC before tape-out”; industrial sign-off
is Calibre DRC + LVS + ERC + antenna + density.

---

## L46–L47 — Layout compaction

Given a *symbolic* layout (sticks, or a loosely spaced mask),
**compaction** pushes rectangles together until a design rule is tight,
minimising area, without changing topology.

### Constraint-graph compaction

1. Build a graph: vertex = rectangle edge, directed edge = “this edge
   must stay ≥ \(d\) from that one” (the DRC number).
2. Longest path from a source = compacted coordinate.
3. Repeat in x, then y (1-D compaction). 2-D is NP-hard; iterate 1-D.

If the constraint graph has a positive cycle, the layout is **infeasible**
(rules contradict the topology — you must jog or move a via).

Compaction was a big deal for full-custom and old standard-cell
generation. Modern standard-cell P&R mostly *does not compact the
whole chip*; it legalises to a manufacturing grid instead. You still
use the idea inside a cell-level layout editor.

**FAIL:** compacting without re-running DRC/LVS. A jog inserted to
break a cycle can cover a contact.

## Exam-style

1. Write Elmore delay for a 2-segment line. Why \(\propto L^2\)?
2. When is a lumped-C model acceptable?
3. Name four categories of design rule with one example each.
4. What is λ? Why did DSM need absolute rules as well?
5. How does 1-D compaction use a longest-path graph? What does a
   positive cycle mean?
