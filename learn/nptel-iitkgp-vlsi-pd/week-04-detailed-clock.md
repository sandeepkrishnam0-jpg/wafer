# Week 4 — Detailed routing and clock design

**Lectures:** L20–L23 Detailed routing · L24–L26 Clock design

Global routing assigned each net a sequence of channels. Detailed routing
fills those channels with **tracks** and **vias**. The second half of the
week introduces *why clocks are not just another net*.

---

## Channel vs switchbox

```
        TOP pins
   +------------------+
   |                  |  LEFT / RIGHT pins  →  channel
   |    routing area  |     (no pins on two opposite sides,
   |                  |      or pins only on top+bottom)
   +------------------+
        BOTTOM pins

A switchbox has pins on all four sides. Harder: you cannot "sweep"
left-to-right as freely.
```

Standard-cell rows leave **horizontal channels** between rows (older
styles) or route **over the cell** on upper metals (modern ASIC, SKY130).
The *algorithms* were born for channels; OTC is the same constraint
graph on more layers.

Two layers assumed in the classic theory: one preferred horizontal, one
vertical, connected by vias. Multi-layer (HVH, VHV, …) is the same idea
stacked.

---

## L20–L23 — Channel routing algorithms

### Horizontal and vertical constraint graphs

From a channel instance (pins on top and bottom, numbered left to right):

- **HCG (horizontal constraint graph):** nets whose horizontal spans
  overlap cannot share a track. This is an interval graph. Colouring it
  = assigning tracks.
- **VCG (vertical constraint graph):** if net \(A\) has a top pin in
  the same column as net \(B\)'s bottom pin, \(A\) must be *above* \(B\)
  (otherwise a vertical would short). Directed. **Cycles** in the VCG
  mean the instance is unroutable on two layers without a **dogleg**
  (splitting a net onto two tracks).

Lower bound on tracks = \(\max(\)clique of HCG, longest path in VCG\()\).

### Left-edge algorithm (Hashimoto–Stevens)

1. Sort intervals (net spans) by left edge.
2. Assign each net to the first track that is free at that column.
3. No vertical constraints considered.

Optimal for the *interval-colouring* problem (pure HCG). Fails when a
VCG edge says “this net must be above that one”.

### Constrained left-edge

Same sweep, but a net is only legal on a track that respects the VCG
(all predecessors already placed above). If the VCG is a forest this
works; cycles need doglegs.

### Deutsch’s dogleg router

Split a net at a column where it has a pin, so the left interval and
the right interval can live on different tracks. Breaks VCG cycles.
More vias, more tracks sometimes, but routable.

### Other names the course expects

- **Yoshimura–Kuh** net-merge: merge nets that can share a track,
  shrinking the VCG.
- **Greedy channel router** (Rivest–Fiduccia): column by column, five
  local rules (collapse, add jog, raise/lower, …). Always finishes;
  track count is not optimal.
- **YACR2**, **switchbox routers** — extend the same constraint-graph
  thinking to four-sided regions.

**FAIL:** a cycle in the VCG plus a via restriction (“this layer cannot
jog”) → unroutable channel. In OpenLane this shows up as DRC shorts or
“unrouted nets”, and the real cause is usually pin order (week 2 L10)
or a floorplan channel that is too thin.

**WAFER:** TritonRoute is a detailed router on a 3-D grid, not a 1980s
channel router, but it is solving the same overlapping-interval + via
problem. P021 UART and P057 MAC are the congested DUTs.

---

## L24–L26 — Clock design (the problem)

A clock is a net that:

- fans out to **every sequential cell**
- must arrive with **bounded skew** (difference of arrival times)
- is the highest-frequency, highest-activity net → power
- cannot tolerate a glitch (illegal ICG is P041)

Definitions you need for weeks 5–6:

| Term | Meaning |
|---|---|
| **Latency** | delay, clock root → this sink |
| **Skew** | \(\|lat_i - lat_j\|\) for sinks \(i,j\) that share a timing path |
| **Local skew** | skew between the two flops of one path (what STA uses) |
| **Global skew** | max−min latency over all sinks (easier to quote, weaker) |
| **Jitter** | period variation over time (PLL, supply noise) — not a router issue |
| **Duty cycle** | high-time / period; pulsed latches care |
| **Insertion delay** | same as latency, from the port / generated clock |

Setup (next week) with skew:

\[
T \ge t_{co} + t_{logic,max} + t_{su} + t_{skew}
\]

Hold (same edge, no \(T\)):

\[
t_{co} + t_{logic,min} \ge t_h + t_{skew}
\]

Useful skew: a *deliberately* late clock at the capture flop *helps
setup* and *hurts hold*. CTS can steal from one to pay the other.
Zero skew is a convenient special case, not always optimal.

**CLK:** Wafer’s interpreter has zero delay and zero skew. Every Pxxx
that passes in the browser can still fail STA after CTS because the
clock tree *adds* latency and local skew.

**FAIL:**

- Gating with `assign gclk = clk & en;` — a glitch when `en` falls
  near the clock edge. That is an **illegal ICG**. See P041 and week 11.
- Clock as a regular signal net in the global router: the tree becomes
  a Steiner MST, skew explodes.
- Forgetting scan clocks / generated clocks in SDC → STA lies.

**WAFER:** P011 counter, P100 heartbeat, P041 ICG. Open the handbook
articles *CTS skew* and *illegal clock gate*.

## Exam-style

1. Draw HCG and VCG for a 4-column channel. Identify a cycle.
2. Why does left-edge ignore the VCG, and when is that OK?
3. What is a dogleg and which graph problem does it fix?
4. Write setup and hold inequalities *with skew*. Which one contains \(T\)?
5. Why is zero skew not always the CTS objective?
