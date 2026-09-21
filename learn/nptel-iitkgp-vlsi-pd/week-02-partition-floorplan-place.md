# Week 2 — Partitioning, floorplanning, placement

**Lectures:** L7 Partitioning · L8–L9 Floorplanning · L10 Pin assignment · L11–L14 Placement

This is the first half of “where does every gate live?”. Routing (weeks 3–5)
can only connect what this week has already sat down.

---

## L7 — Partitioning

**WHY:** a 10M-gate netlist does not fit in one P&R run (memory, CPU,
hierarchy for timing). Split into blocks of roughly equal area with
**few nets crossing** the cut.

### Formulation

Input: hypergraph \(H=(V,E)\), sizes \(s(v)\), \(k\) parts.
Minimise cut size subject to area balance
\(|A_i| \approx |V|/k\) (or \(\mathrm{RatioCut}(A,B)=\mathrm{cut}(A,B)/(|A|\,|B|)\)).

### Algorithms the course walks

**Cluster growth (constructive).** Pick a high-degree seed, repeatedly add
the vertex most connected to the growing cluster, until size \(m\).

**Hierarchical clustering.** Start with \(|V|\) clusters. Merge the most
connected pair, update weights, build a dendrogram, cut it into \(k\) parts.

**Kernighan–Lin (KL), 1970.** Iterative bisection.

1. Start with equal parts \(A,B\).
2. For unlocked \(a\in A, b\in B\), compute **gain** of swapping \(a\leftrightarrow b\)
   (drop in cut).
3. Perform the swap with best gain (even if negative — that is the
   *pass*, to climb out of local minima). Lock both vertices.
4. After \(n/2\) swaps, roll back to the prefix of the pass with the
   best cut. Unlock. Repeat passes until a pass does not improve.

Complexity \(\Theta(n^3)\) naive. Does **not** natively handle hyperedges
or unequal cell sizes (workaround: explode a size-\(s\) cell into an
\(s\)-clique with infinite-weight edges).

**Fiduccia–Mattheyses (FM), 1982.** Move **one** vertex at a time, not a
pair. Bucket-sort gains → almost linear per pass. Handles hypergraphs and
balance windows. This is what real partitioners grew out of.

**FAIL:** a min-cut that ignores timing will cut the critical path. Later
lectures add *timing-driven* partitioning (keep critical nets inside a
part).

---

## L8–L9 — Floorplanning

**WHY:** blocks from partitioning are still *soft* (area known, aspect
ratio free-ish). Floorplanning assigns a rectangle to each block and
their relative positions, leaving channels / routing regions.

Two families of floorplans:

| | Slicing | Non-slicing |
|---|---|---|
| How you build it | Recursively cut a rectangle H or V | Arbitrary “mosaic” of rectangles |
| Representation | **Polish expression** over blocks and operators \(+\times\) | Sequence pair, TCG, B*-tree, … |
| Area opt | Stockmeyer — \(O(n^2)\) for slicing | Harder; SA on the representation |

**Simulated annealing on a Polish expression** (Wong–Liu style):

- Moves: swap two blocks, complement a chain of operators, … 
- Cost: area of the root rectangle + \(\lambda \times\) estimated wire
- Temperature cools; accept \(\Delta C>0\) with probability \(e^{-\Delta C/T}\)

**CLK:** macros that contain PLLs / clock roots should sit where the
tree can be balanced (week 5). A long thin floorplan makes H-trees ugly.

**FAIL:** utilisation so high that channels vanish. Global route then
overflows no matter how good the router is. TinyTapeout tiles fail this
way if you jam a CPU into ~160×100 µm.

---

## L10 — Pin assignment

Once blocks have a shape, **where** on the boundary do nets leave?

Goals: reduce crossing, shorten estimated HPWL, honour keep-outs.
Classic heuristics: concentric-circle assignment, top-down from a
global net, channel pin assignment after a channel is defined.

**WAFER:** in OpenLane this is `FP_PIN_ORDER_CFG` / `set_io_pin_constraint`.
P100’s `id[7:0]` bits should come out in order or the package diagram lies.

---

## L11–L14 — Placement

**WHY:** every standard cell gets an \((x,y)\) on a row. Quality here
dominates wirelength, congestion, and (after CTS) timing.

Wirelength proxy used everywhere:

\[
\mathrm{HPWL}(e)=\bigl(\max x_i-\min x_i\bigr)+\bigl(\max y_i-\min y_i\bigr)
\]

Half-perimeter of the bounding box of the net’s pins. Cheap, correlates
with routed length for 2–3 pin nets, lies for high-fanout.

### Algorithm classes

1. **Constructive / min-cut.** Recursively bipartition the remaining
   cells with KL/FM, assign parts to left/right (or top/bottom) of the
   current region. Fast, quality mediocre, good initial.

2. **Force-directed / quadratic.** Treat nets as springs. Solve
   \(C\mathbf{x}=\mathbf{d}\) (Laplacian of the clique/star model) for
   x then y. Cells overlap; a *legalisation* step snaps them to rows
   and spreads overlaps. This is the ancestor of RePLace / Electrostatics
   placers.

3. **Simulated annealing (TimberWolf).** Perturb: move a cell, swap two
   cells, change a row. Cost = wire + overlap + timing. Slow, famous,
   still the mental model for “try a move, maybe accept a worse one”.

4. **Analytical + legalisation** (what OpenROAD does): global analytical
   placement, then detailed placement (optimal interleaving in a window).

**CLK:** placement *creates* the sink set for CTS. A cluster of flops
far from the clock root is a skew / latency problem you cannot route
away.

**FAIL:**

- Ignoring blockages (macros, tap cells) → overlap, DRC.
- Optimising HPWL only → a long chain of combo logic gets placed in a
  line that cannot meet setup (week 6). Need *timing-driven* placement
  (L37).
- Utilisation > ~70% on a small tile → unroutable.

**WAFER:** OpenLane stage `place`. For P057–P061 (systolic PE) the
array *wants* a regular grid — tell the floorplan that, or the placer
will scramble the wavefront.

## Exam-style

1. Write KL one pass. Why may you accept a negative-gain swap?
2. Why is FM usually preferred to KL on real netlists?
3. Give one slicing and one non-slicing representation.
4. Define HPWL. For which nets is it a bad estimate?
5. Contrast min-cut placement with quadratic placement.
