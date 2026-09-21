# Week 10 — ATPG, DFT, boundary scan, BIST

**Lectures:** L53 Test pattern generation · L54 Design for testability · L55 Boundary scan · L56–L57 BIST

Week 9 defined faults. This week *finds vectors* and then *changes the
RTL* so that finding them is possible on a real sequential chip.

---

## L53 — Automatic test pattern generation (ATPG)

Combinational ATPG for a stuck-at fault \(f\):

1. **Activate** the fault (drive the opposite value onto the line).
2. **Propagate** the fault effect to a primary output (a D-frontier).
3. **Justify** the values you assumed, back to primary inputs.

Roth’s five-valued algebra: \(0,1,X,D,\overline{D}\)
(\(D\) = 1 in good / 0 in faulty).

**D-algorithm (Roth):** always tries to propagate; exhaustive on the
search tree; complete but slow.

**PODEM (Goel):** only assigns **primary inputs**, simulates forward,
backtracks. Faster on real circuits, still complete.

**FAN**, **SOCRATES**, … : heuristics on top of PODEM (unique
implication, head lines). Industrial ATPG (TetraMAX, Tessent, FastScan)
is this family plus SAT.

Sequential ATPG without DFT is a nightmare (time-frame expansion).
That is why scan exists.

**FAIL:** ATPG reports 99% and you ship. The 1% untestable may be
*redundant* logic (OK) or *uncontrollable* because of a busted reset
(not OK). Read the unclassified faults.

---

## L54 — Design for testability (DFT)

Make the circuit obey ATPG’s dreams.

### Ad-hoc

Test points, muxes to break loops, disable internal oscillators. Does
not scale.

### Scan (the default ASIC DFT)

Replace every flop with a **scan flop**: extra `si`, `se` (scan enable),
`so`. In scan mode the flops form one or more **shift registers**.

Test a vector:

1. `se=1`, shift the vector into the chain (N clocks for N flops).
2. `se=0`, apply 1 (or 2, for delay) functional clock(s).
3. `se=1`, shift the capture values out.

The combo cloud between flops is now a combinational ATPG problem.
Cost: ~5–10% area, extra pin or muxed pin, scan-shift power, extra
hold-timing on the scan path (the #1 hold-closure pain after CTS).

**WAFER:** P064 is the scan-related project. Wafer itself does not
insert scan; an OpenLane/DFT compiler would. The FAIL to remember:
scan paths are *short* combo (flop to flop) and fail **hold**, not
setup.

Mux-D vs clocked-scan vs LSSD: three cell styles. Mux-D is what
SKY130 digital flows typically give you.

---

## L55 — Boundary scan (IEEE 1149.1 / JTAG)

Board-level: you cannot probe a BGA. Each chip I/O gets a **boundary
scan cell**; cells form a chain around the die, accessed through a
4/5-pin **TAP**: `TCK, TMS, TDI, TDO` (+ optional `TRST`).

TAP controller = 16-state FSM driven by `TMS`. Instructions:
`BYPASS, EXTEST, SAMPLE/PRELOAD, IDCODE, INTEST, …`

**EXTEST** drives/captures the *board* traces between chips — that is
why it exists. On-chip scan is a different chain; they can share the
TAP as an access port.

**FAIL:** leaving `TMS` floating on the board. The TAP wanders, the
chip looks dead. Tie TAP pins in the pad ring.

---

## L56–L57 — Built-in self-test (BIST)

Put the tester **on the die**.

```
  LFSR  ──►  CUT  ──►  compressor (MISR)
   ▲                      │
   └──── BIST controller ─┘   go/nogo bit
```

- **LFSR** (linear feedback shift register) generates a long
  pseudo-random stream from a tiny seed. Primitive polynomial ⇒ max
  period \(2^n-1\).
- **MISR** (multiple-input signature register) compresses outputs into
  a signature. Aliasing probability \(\approx 2^{-k}\) for a \(k\)-bit
  MISR — small, not zero.
- **STUMPS**: PRPG feeds multiple scan chains, MISR sees the chain
  outputs. The industrial logic-BIST shape.
- **Memory BIST:** march algorithms (March C-, …) on SRAMs, not LFSRs
  over stuck-at. A memory compiler emits the MBIST collar.

Trade-off: area + extra clocking vs zero ATE vectors. Almost every
SoC has MBIST; logic BIST is common on automotive / high-reliability.

**CLK:** BIST and scan need a test clock that may be bypassed from a
pad (so you can run at-speed or slow). CTS must treat `test_clk` as a
real clock. SDC: generated clocks, `set_case_analysis` on `se`.

**FAIL:** LFSR that never produces the all-zero state (normal) but
your CUT needs all-zero to activate a fault; or a MISR seed mismatch
between simulation and silicon (the classic “BIST red, chip is fine”).

**WAFER:** there is no on-chip LFSR in P001–P100 by default. Use the
notes when you extend a project: an LFSR DUT is a good L03/L04
exercise, and a MISR is an XOR-of-flops — both Wafer-legal.

## Exam-style

1. D vs \(\overline{D}\). Steps to test output `sa0` of an AND.
2. Why sequential ATPG without scan does not scale.
3. Draw a mux-D scan flop and the three-phase (shift–capture–shift) test.
4. TAP pins and the purpose of EXTEST vs BYPASS.
5. Why can a MISR alias? Order of magnitude of aliasing for 32 bits.
