# Week 5 — Clock network synthesis and power/ground

**Lectures:** L27–L30 Clock network synthesis · L31 Power and ground routing

Week 4 stated the clock *problem*. This week builds the *tree* (or mesh)
and then the analog cousin: the power grid.

---

## L27–L30 — Clock network synthesis (CTS)

Goal: connect the clock port (or PLL) to every sink so that:

- local skew is inside the budget (often tens of ps on 130 nm, single-digit
  ps on N3)
- transition time (slew) at each sink is legal (or Liberty is a lie)
- buffer count / wire cap stay inside the power budget
- DRC on the clock layers is clean

### Geometric trees (ignore sink positions first)

**H-tree.** Recursively put an H whose four tips are the centres of four
quadrants. Perfect zero skew on a **uniform grid of sinks** with uniform
load. Real chips are not a uniform grid, so H-trees are a block-level
starting point, not the whole answer.

**X-tree.** Same idea on diagonals. Shorter wires, worse for Manhattan
routing layers.

### MMM — Method of Means and Medians (Jackson, Srinivasan, Kuh 1990)

For *arbitrarily placed* sinks:

1. Recursively partition the current sink set into two equal-cardinality
   subsets (the **median** cut, usually by x then by y alternating).
2. Connect the **mean** (centre of mass) of the parent set to the means
   of the two children.
3. Recurse until one sink.

Topology follows the partition tree; embedding is “centre to centres”.
Skew is small but not exactly zero, because wire delay is not linear in
geometric length once buffers and load differ.

### Geometric matching

Pair sinks (or subtrees) that are nearest, connect each pair to its
centre, repeat. Bottom-up instead of MMM’s top-down. Tends to shorter
wire.

### Exact zero-skew and DME

Elmore delay (week 8) of a RC tree can be equalised exactly:

- **Tsay’s zero-skew embedding:** given a topology, place the merge
  point of two child subtrees so Elmore delays match (maybe tapping
  a segment, maybe elongating a wire — *snaking*).
- **DME (Deferred-Merge Embedding):** do not pick the merge *point*
  yet. For each subtree store a **merging segment** (locus of points
  that still allow zero skew). Bottom-up construct segments, top-down
  pick the actual points. Wirelength-optimal among zero-skew embeddings
  of that topology.

Modern CTS (TritonCTS, CCOpt) = topology from clustering / MMM-like
cuts + DME-style embedding + **buffer insertion** for slew + useful
skew from STA.

### Meshes

A clock *mesh* (grid of shorts) plus spines: very low skew, very high
power, hard to analyse. GPUs / high-end CPUs use meshes at the top
level; TinyTapeout does not.

**CLK:** after CTS every timing path has two extra numbers: launch
latency and capture latency. Their difference is local skew. SDC
`set_clock_uncertainty` is the *budget* you leave for residual skew +
jitter.

**FAIL:**

- Buffering a clock with a regular `BUF_X1` chain that does not match
  load — slew blows up, delay is data-dependent (crosstalk + Miller).
- Clock routing on a high-resistance layer.
- ICG cells placed far from the flops they gate → enable-timing path
  becomes critical, or the gate clocks a glitch.

**WAFER:** OpenLane `clock_tree`. P100 looks trivial in the browser
and grows a real tree of clock buffers on SKY130. P041 needs a
*liberty-integrated* ICG cell (`CLKGATE`), not `and`.

---

## L31 — Power and ground routing

Power nets are also high-fanout, but the spec is **DC + electromigration**,
not skew.

### Trees vs meshes

| | P/G tree | P/G mesh (grid) |
|---|---|---|
| Area / metal | cheaper | expensive |
| IR drop | high, path-dependent | low, many parallel paths |
| EM | one path takes all current | shared |
| Analysis | easy | a linear system \(G\mathbf{v}=\mathbf{i}\) |

ASICs use a **mesh**: thick top-metal stripes (VDD/VSS alternating)
dropped through vias to a standard-cell **power rail** on M1 at each
row. Macro blocks get rings.

### What you size against

- **IR drop:** \(V_\mathrm{cell}=V_{DD}-I\cdot R_\mathrm{path}\). A cell
  at 90% of \(V_{DD}\) is slower (setup fail) and can lose noise margin.
- **Ground bounce / SSN:** the dual of IR on VSS, plus \(L\,di/dt\) on
  package pins.
- **Electromigration:** average current density in a wire < foundry limit,
  or the wire voids over years.
- **Decap / tap:** well ties and decoupling caps kill latchup and supply
  resonance. OpenLane inserts them; Magic DRC fails if you skip.

**Routing algorithm:** not maze-search for a signal. You *draw* a
grid, then check IR with a power-grid solver. If a region is hot, widen
stripes or add a strap.

**FAIL:** a TinyTapeout tile with a hungry ALU and a skinny M1 rail →
IR drop that STA (which assumed nominal \(V_{DD}\)) never saw. P057
MAC arrays are the usual suspects.

**WAFER:** OpenLane PDN (`pdn.tcl`). Handbook: *OpenLane DRC*, *IR not
modelled by default*.

## Exam-style

1. Sketch an H-tree of depth 2. Why is skew zero only for identical loads?
2. MMM: what is “mean” and what is “median”?
3. What does DME defer, and why?
4. Write the IR-drop expression and name two reliability effects of a
   weak grid.
5. Why is a clock tree not routed by Lee’s algorithm?
