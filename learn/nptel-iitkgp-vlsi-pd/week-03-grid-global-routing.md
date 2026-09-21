# Week 3 — Grid routing and global routing

**Lectures:** L15–L17 Grid routing · L18–L19 Global routing

Placement produced pin coordinates. Routing draws the wires. The course
splits this into **grid / maze** (find a path on a unit grid), then
**global** (which coarse regions a net will use), then week 4 **detailed**
(actual tracks in a channel).

---

## Grid model

The plane is an \(N\times N\) grid. A cell is either empty, an obstacle
(macro or already-routed wire), source \(S\), or target \(T\).
Moves: 4-neighbour (Manhattan). Cell size must fit wire width + spacing
(e.g. 5λ for two lines plus gap — week 8).

**Objective:** a path from \(S\) to \(T\) that exists, is short, and does
not bend more than it must (vias / jogs cost).

---

## L15–L17 — Maze routers

### Lee’s algorithm (1961)

Breadth-first wave from \(S\):

1. **Expansion.** Label every unvisited neighbour of cells at distance
   \(i\) with \(i+1\). Stop when \(T\) is labelled (or the wave dies).
2. **Retrace.** From \(T\) walk to a neighbour with label \(L-1\),
   then \(L-2\), … back to \(S\). Prefer the walk that turns less.
3. **Clean.** Erase labels. Freeze the path as obstacle for the next net.

Guarantees a **shortest** path if one exists. Time/space \(O(N^2)\) on an
\(N\times N\) grid. Painful on a full chip.

**FAIL:** net ordering. Lee is sequential: net 1 can wall off net 2.
Rip-up and reroute exists because of this.

### Hadlock’s algorithm

Same guarantee, faster in practice. Cost of a cell is the **detour
number** \(D(P)\): how many steps the path has taken *away* from \(T\).
Expand lowest \(D\) first → the search is biased toward the target, and
only fans out when an obstacle forces a detour. Retrace like Lee.

(The lecture recap’s “headlocks” is this algorithm.)

### Soukup

Run a *line-search / depth-first* dash toward \(T\); if blocked, fall
back to Lee expansion around the obstacle. Faster average, still
optimal if you fall back correctly.

### Line-search: Mikami–Tabuchi and Hightower

Do **not** fill the grid. From \(S\) (and \(T\)) shoot maximal
horizontal/vertical *escape segments* until a segment from \(S\) hits a
segment from \(T\).

- **Mikami–Tabuchi:** every grid point on a segment is a new origin
  (complete, slower).
- **Hightower:** only generate a new perpendicular from a *point just
  past an obstacle* (faster, can miss a path).

Much less memory than Lee. Preferred when the grid is huge and obstacles
are rectilinear blocks.

**Comparison you should be able to recite:**

| | Lee | Hadlock | Line search |
|---|---|---|---|
| Finds path if one exists | yes | yes | Hightower: not always |
| Shortest | yes | yes | not guaranteed |
| Memory | full grid | full grid | segments |
| Speed | slow | faster toward \(T\) | fastest typical |

---

## Multi-terminal nets

A \(k\)-pin net is a **Steiner tree** in the rectilinear metric
(RSMT): a tree of Manhattan edges that may add extra Steiner points.
NP-hard. Practice: MST of the pins, then rectilinearise; or FLUTE-style
lookup for small \(k\). Maze routers are then run *segment by segment*.

**FAIL:** connecting high-fanout clk with a maze router as if it were
data. Clock is week 5 — a *balanced* tree, not a short tree.

---

## L18–L19 — Global routing

Detailed maze on the whole chip does not scale. Global routing:

1. Overlay a **coarse grid** (GCells) or a **channel/switchbox graph**.
2. Each GCell edge has a **capacity** (how many tracks fit).
3. For every net, pick a tree of GCells from pin to pin.
4. **Overflow** = demand − capacity. Cost = wirelength + \(\lambda\cdot\) overflow.

Then detailed routing (week 4) is invoked *inside* each GCell/channel
with a much smaller instance.

Algorithms: maze on the coarse graph, Steiner trees, ILP / multi-commodity
flow for the whole set of nets (too slow; used as a formulation, not a
runtime). Iterative rip-up of overflowing nets.

**CLK:** clock nets are usually *not* global-routed with data. CTS
emits a pre-routed tree; the signal router must treat those wires as
obstacles (or special nets).

**WAFER:** OpenLane `global_route` (FastRoute / TritonRoute global).
If a Pxxx fails with “congestion overflow”, the floorplan/placement of
week 2 is the real bug, not the router.

## Exam-style

1. Expand Lee from \(S\) for three steps on a 5×5 grid with one obstacle.
   Retrace.
2. What is Hadlock’s detour number, and why is expansion faster?
3. Why can Hightower miss a path that Lee would find?
4. Distinguish global routing from detailed routing in one sentence each.
5. Why is HPWL not a routing algorithm?
