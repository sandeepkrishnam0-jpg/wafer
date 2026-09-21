# Week 9 — Testing, fault modeling, fault simulation

**Lectures:** L48 Testing of VLSI circuits · L49–L50 Fault modeling · L51–L52 Fault simulation

Physical design can be perfect and the wafer still ships dead dice.
Testing is how you *know*. The course now switches from CAD geometry
to **CAD for test**.

---

## L48 — Why test

Defects: extra/missing metal, pinholes in oxide, particles, via voids,
implants off-spec. You cannot enumerate physical defects, so you
**abstract** them as **logical faults** and measure quality as
**fault coverage**:

\[
\mathrm{coverage}=\frac{\text{detected faults}}{\text{faults in the model}}
\]

A tester applies input vectors, compares outputs to the expected golden
response. Exhaustive test of an \(n\)-input sequential machine is
impossible (\(2^{n+s}\) with \(s\) state bits). Hence structural test
tied to a fault model.

Other words:

- **Yield** = good dice / total dice. Test *measures* yield; it does
  not create it (DFT can *protect* yield by making test short enough).
- **DL (defect level)** ≈ \(1 - Y^{1-C}\) (Williams–Brown): even with
  high yield, low coverage ships failures.
- **ATE** = automatic test equipment. Time on ATE is money, so short
  vectors + on-chip compression / BIST (week 10).

**WHY in a physical-design course:** scan flops, BIST controllers, and
boundary-scan cells are *cells that P&R must place* and *clocks that
CTS must balance*. A chip that cannot be tested is not a product.

---

## L49–L50 — Fault models

### Stuck-at (the default)

A line is permanently 0 or 1 (`sa0` / `sa1`). For \(n\) lines, \(2n\)
single stuck-at faults. **Single stuck-at** (one at a time) is the
workhorse: cheap, catches a surprising fraction of real defects.

**Multiple stuck-at** explodes combinatorially; used in analysis, not
ATPG of large chips.

### Equivalence and dominance (fault collapsing)

Two faults \(f_1,f_2\) are **equivalent** if they produce the same
faulty function — test one, you’ve tested the other.
Example: AND-gate input `sa0` ≡ output `sa0`.

\(f_1\) **dominates** \(f_2\) if every test for \(f_1\) also detects
\(f_2\). Keep the dominated fault’s representative carefully: ATPG for
a dominating fault is *harder*, so collapsing to the dominated set
shrinks the target list.

Collapsed single stuck-at is typically ~40–60% of \(2n\).

### Bridging

Two lines shorted. Wired-AND or wired-OR depending on the drivers
(and on CMOS, often a *dominant* value plus extra delay). Not covered
by stuck-at; IDDQ / bridging ATPG exists.

### Transistor stuck-open / stuck-short

CMOS NAND: a stuck-open in the pull-down can turn the output into a
**sequential** node (floats, keeps previous value). Needs a *two-pattern*
test. Stuck-short creates a contention path, often caught by IDDQ.

Stuck-at **cannot** model stuck-open. That is a favourite exam point.

### Delay faults

Gate-delay and path-delay models: the circuit is functionally right at
DC and wrong at speed. Transition ATPG, at-speed scan. 2026 production
test is as much delay as stuck-at; the lectures introduce the idea.

---

## L51–L52 — Fault simulation

Given a vector (or a sequence), which faults would it detect?

| Method | Idea | Cost |
|---|---|---|
| **Serial** | inject one fault, resimulate | \(O(F)\) full sims, simple |
| **Parallel** | pack 32/64 faults in a machine word, bitwise | ~64×, no \(X\) easily |
| **Deductive** (Armstrong) | with the good circuit, maintain the *set* of faults that would invert each line | set operations per gate |
| **Concurrent** (Ulrich–Baker) | each gate carries a list of (fault, local-value) that differ from good | fastest typical, more memory |

Fault sim is how you **grade** a test set and how ATPG (week 10) knows
it is done.

**FAIL:** 100% stuck-at on an untested RAM is a lie — memories use
march tests, not stuck-at ATPG. Same for analog / PLLs / I/O.

**WAFER:** P001–P020 are small enough to *think* through stuck-at by
hand (that is the exam skill). P064 scan, P100 heartbeat: imagine a
`sa0` on `rst_n` — the chip never leaves reset; your functional TB
might still pass if it only checks after reset is released *and* you
never assert reset again.

## Exam-style

1. Why not enumerate physical defects? What is a fault model for?
2. Count collapsed stuck-at on a 2-input NAND (show equivalence).
3. Why does stuck-open need two patterns?
4. Serial vs concurrent fault simulation: one line each.
5. Williams–Brown: what happens to shipped DPM if coverage drops at
   constant yield?
