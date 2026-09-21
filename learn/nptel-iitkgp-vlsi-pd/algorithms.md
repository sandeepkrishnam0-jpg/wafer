# Algorithm cheat-sheet (NPTEL 106105161)

One page per family. Complexity is the exam form, not a paper bound.

## Partitioning

| Algorithm | Moves | Handles hypergraphs? | Typical cost |
|---|---|---|---|
| Cluster growth | constructive, seed + greedy | loosely | fast, so-so cut |
| Hierarchical clustering | merge heaviest | yes (by weight update) | dendrogram |
| **Kernighan–Lin** | swap pair, lock, roll back best prefix | no (graph) | \(O(n^3)\) |
| **Fiduccia–Mattheyses** | move one vertex, gain buckets | yes | ~linear per pass |
| Ratio-cut | objective \(\mathrm{cut}/(|A||B|)\) | — | avoids tiny parts |

## Floorplan / place

| Algorithm | Representation / model | Notes |
|---|---|---|
| Wong–Liu SA | slicing Polish \(+\times\) | area + wire |
| Stockmeyer | slicing tree | exact area of a slicing |
| Min-cut place | recursive KL/FM | good initial |
| Quadratic / force | \(C\mathbf{x}=\mathbf{d}\) | overlaps; legalise after |
| TimberWolf SA | cell swap/move | classic detailed/global |

HPWL: \((\max x-\min x)+(\max y-\min y)\) per net.

## Grid / global route

| Algorithm | Finds path? | Shortest? | Memory |
|---|---|---|---|
| **Lee** maze | if exists | yes | full grid |
| **Hadlock** | if exists | yes | full grid, biased to \(T\) |
| **Soukup** | if exists | yes (with fallback) | mixed |
| **Mikami–Tabuchi** line search | if exists | no | segments |
| **Hightower** line search | not always | no | fewest segments |
| RSMT / FLUTE | tree for \(k\)-pin | length-optimal-ish | global |
| Maze on GCells | global | overflow-aware | coarse |

Hadlock cost = **detour number** (steps away from \(T\)).

## Detailed route

| Algorithm | What it solves |
|---|---|
| Left-edge | interval colouring of HCG; ignores VCG |
| Constrained left-edge | respects acyclic VCG |
| Deutsch dogleg | splits a net to break VCG cycles |
| Yoshimura–Kuh | net merge on VCG |
| Greedy (Rivest–Fiduccia) | column sweep, always finishes |
| YACR2 | channel, more layers / vias |

Track lower bound = \(\max(\)HCG clique, VCG longest path\()\).

## Clock

| Algorithm | Idea |
|---|---|
| H-tree / X-tree | recursive symmetric geometry |
| **MMM** | median partition, mean-to-means embed |
| Geometric matching | bottom-up pairing |
| Tsay zero-skew | Elmore-equal merge points |
| **DME** | defer the merge *point*; keep a segment |

## Timing / physical synth

| Object | Formula / idea |
|---|---|
| Slack | \(\mathrm{RAT}-\mathrm{AAT}\) |
| Setup | \(T \ge \Delta_{max}+t_{su}+t_{skew}\) |
| Hold | \(\Delta_{min} \ge t_h+t_{skew}\) |
| Elmore | \(\sum R_k C_{dwn}(k)\) |
| van Ginneken | DP Pareto (cap, delay) on an RC tree |
| TDP / TDR | net weight \(\propto 1/\mathrm{slack}\) |

## Test

| Object | One line |
|---|---|
| Stuck-at count | \(2n\) single, then collapse |
| D-algorithm | 5-valued, assign any line |
| PODEM | assign PIs only |
| Scan | shift–capture–shift |
| JTAG TAP | `TCK TMS TDI TDO`, EXTEST for the board |
| LFSR / MISR | stimulus / signature, aliasing \(2^{-k}\) |

## Power

\[
P=\alpha C V_{DD}^2 f + P_{sc} + I_{leak}V_{DD}
\]

Legal ICG = latch the enable, then AND/OR with clk. Never `clk & en`.
