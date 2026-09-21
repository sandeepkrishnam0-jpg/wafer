# Exam / interview cheat-sheet

Typical NPTEL assignment and viva questions, with the answer the
course wants. Work them closed-book, then check.

## Formulas to write in the first two minutes

\[
\mathrm{HPWL}=\Delta x+\Delta y,\quad
\mathrm{RatioCut}=\frac{\mathrm{cut}(A,B)}{|A|\,|B|}
\]

\[
\mathrm{slack}=\mathrm{RAT}-\mathrm{AAT}
\]

\[
T \ge \Delta_{\max}+t_{su}+t_{skew},\qquad
\Delta_{\min} \ge t_h+t_{skew}
\]

\[
T_D(i)=\sum_{k\in path(i)} R_k C_{\downarrow}(k)
\qquad\text{(Elmore)}
\]

\[
P=\alpha C V_{DD}^2 f + P_{sc} + I_{leak}V_{DD}
\]

\[
\text{stuck-at (single)}=2n,\quad
\text{MISR aliasing}\approx 2^{-k}
\]

## 20 questions

1. **Y-chart.** Place RTL, gate netlist, GDS.  
   Behavioural / structural / physical × three abstractions.

2. **Why hypergraph?** A net with 4 pins is one hyperedge, not 6 graph
   edges. Cut of that net is not 6.

3. **KL vs FM.** KL swaps pairs, \(O(n^3)\), graphs. FM moves one
   vertex, buckets, hypergraphs, almost linear per pass.

4. **Why accept a negative-gain swap in KL/FM?** The rest of the pass
   may climb out of a local minimum; you keep the *best prefix*.

5. **Slicing vs non-slicing.** Slicing = recursive H/V cuts = Polish.
   A spiral of rooms is non-slicing.

6. **Lee vs Hadlock vs Hightower.** Lee: BFS, shortest, slow. Hadlock:
   detour cost, shortest, faster toward \(T\). Hightower: escape
   segments, can miss.

7. **What is a dogleg?** Split a net onto two tracks so a VCG cycle
   disappears.

8. **Why is left-edge not enough?** It colours the HCG and ignores
   vertical constraints.

9. **Zero skew vs useful skew.** Zero is easy to state. Useful skew
   *helps setup* by delaying the capture clock, at hold’s expense.

10. **H-tree fails when…** sinks are not a uniform grid or loads
    differ. Then MMM / DME.

11. **Hold does not contain \(T\).** Slowing the clock never fixes
    hold. Add delay or cut skew.

12. **False path.** Structurally there, logically dead. Must be
    declared or STA treats it as real.

13. **Why can max-sizing the critical path slow it down?** Self-loading
    (input C of the fat cell) and extra load on the previous stage.

14. **Elmore \(\propto L^2\).** \(R\propto L\), \(C\propto L\), product
    along the line.

15. **Name four DRC categories.** Width, spacing, enclosure, overlap
    (plus via/contact, antenna, density).

16. **Stuck-open vs stuck-at.** Stuck-open in CMOS can float a node
    (needs two patterns). Stuck-at cannot model that.

17. **Scan’s three phases.** Shift in (`se=1`), capture (`se=0`, one
    func clock), shift out (`se=1`).

18. **EXTEST vs INTEST.** EXTEST tests *board* interconnect between
    chips. INTEST tests *on-chip* logic through boundary cells.

19. **Illegal clock gate.** `clk & en` glitches. Legal: latch enable
    on the inactive phase, then gate.

20. **Which term of \(P\) is quadratic in voltage?** Dynamic
    \(\alpha C V^2 f\). That is why DVFS / parallel-and-voltage works.

## Trap answers (the course punishes these)

- “Hold improves if I increase the period.” No.
- “Lee is a global router.” No — Lee is a grid/maze path finder;
  global routing is on GCells with capacity.
- “H-tree has zero skew on any die.” Only identical loads + symmetric
  geometry.
- “100% stuck-at means the RAM is tested.” No. March tests.
- “Physical design is just routing.” Partition, floorplan, place, CTS,
  P/G, STA, DRC, compaction, test all sit in this course for a reason.

## Map onto a viva with Wafer open

Pick **P100**. Say out loud:

1. Style: standard-cell candidate (week 1).
2. Place the counter + id register (week 2).
3. Clock tree to both flops (weeks 4–5).
4. `create_clock -period 20` (week 6).
5. DRC on SKY130, not λ (week 8).
6. A `sa0` on `rst_n` is a test problem (week 9).
7. Gating that clock with AND is a power *and* a CTS bug (weeks 5, 11).

That is the whole course, on one DUT.
