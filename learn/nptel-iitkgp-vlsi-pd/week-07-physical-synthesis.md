# Week 7 — Physical synthesis and performance-driven flow

**Lectures:** L38 Timing-driven routing · L39–L40 Physical synthesis · L41 Performance-driven flow · L42 Misc. timing optimisation

Placement + CTS + route produce geometry. STA then says some paths fail.
**Physical synthesis** is the set of *netlist edits that see geometry*:
you are no longer in “logic synthesis land”.

---

## L38 — Timing-driven routing

Global/detailed routers minimise wirelength + congestion by default.
A critical net wants **short, buffered, low-crosstalk** routing, even if
that steals resources from a non-critical net.

Techniques:

- net weights from slack (same idea as TDP)
- Steiner tree with delay (Elmore) as cost, not length
- layer assignment: critical nets on thick upper metal
- buffer-aware routing (do not snake a critical net under a macro)

**FAIL:** timing-driven route of *everything* → congestion explosion,
then the critical path is worse because it detoured around the mess.
Weight only the actual violators.

---

## L39–L40 — Physical synthesis moves

### Gate sizing

Liberty has `INV_X1, X2, X4, …`. Bigger cell: more drive, more input
cap (hurts the *previous* stage), more leakage. Optimal sizing is a
continuous problem (TILOS / logical effort / Lagrangian) discretised
onto the library.

Rule of thumb the course wants: size along the critical path, watch
the load on the fanin. Blindly max-sizing the whole netlist burns
power and can *slow down* a stage (self-loading).

### Buffer insertion

A long net is an RC line (week 8). Delay grows \(\propto L^2\) without
buffers, \(\propto L\) with optimally spaced repeaters.

**van Ginneken** (1990): dynamic program on an RC tree that, at each
node, keeps the Pareto front of (cap, delay) options — *insert buffer /
inherit child*. Polynomial, still the backbone of CTS and signal
buffering.

Illegal: buffering a *clock* with a data buffer cell that is not
balanced rise/fall.

### Netlist restructuring

- **Cloning** a high-fanout gate so each copy drives a subset.
- **Re-wiring / redundancy** (add a duplicate path, remove a series
  gate).
- **Retiming:** move flops across combo logic to balance \(\Delta_{\max}\).
  Changes the scan chain and the reset story; Wafer P011-style counters
  retime badly if you forget `rst`.
- **Logic recoding** of an FSM (binary vs Gray vs one-hot) — week 11
  also cares, because activity changes.

### Layer / via / wire spreading

Not a netlist edit, but in the same closure loop: spread wires to cut
coupling cap on a critical net (crosstalk delay is a *delta* on AAT).

---

## L41 — Performance-driven design flow

The ordered flow of week 1 is replaced by a **loop**:

```
RTL
  ├─ logic synth (area/delay/power weights)
  ├─ place (wire + timing weights)
  ├─ CTS
  ├─ route
  ├─ extract + STA
  ├─ physical synth (size / buffer / clone / retime)
  └─ back to place or route   until WNS ≥ 0
sign-off corners → DRC/LVS → GDS
```

This is what Fusion Compiler / Innovus “last mile” is. OpenLane does a
weaker version of the same loop (resizer timing/repair_design,
repair_hold).

**WHY iteration:** every move that fixes setup on path A dumps extra
cap on path B. Closure is a *fixed point*, not a single pass.

---

## L42 — Other timing tricks

- **Useful skew** (week 4): steal from hold-healthy paths.
- **Multi-Vt:** HVT on non-critical (leakage), LVT on critical (speed).
  SKY130 has this in a limited way; N3 lives on it.
- **Time borrowing** with latches (pulsed / transparent). Harder STA,
  not in Wafer’s subset.
- **Pipeline the critical path** — architectural, not CAD. A 32-bit
  combo add that fails 50 MHz becomes two 16-bit adds and a flop.
  That is often cheaper than fighting physical synthesis.

**CLK:** every physical-synth move must be re-simulated if it can
change function (retime, clone with inverted enable, FSM recode).
Sizing and buffering should be functionally inert — still re-run the
gate-level TB with SDF once, because hold will move.

**FAIL:** `repair_hold` dumping a buffer chain on a false path you
forgot to declare; or retiming across an asynchronous reset.

**WAFER:** OpenLane `resizer` stages. P057 systolic PE: the wavefront
*is* a pipeline — do not let the tool retime it into a different
latency or the TB’s cycle counts lie. P041: do not let sizing replace
the ICG with `AND2`.

## Exam-style

1. Why can upsizing every cell on the critical path make delay *worse*?
2. State the idea of van Ginneken in two sentences.
3. Name four physical-synthesis transforms.
4. Draw the performance-driven loop and mark where STA runs.
5. Give one timing fix that is *architectural* rather than physical.
