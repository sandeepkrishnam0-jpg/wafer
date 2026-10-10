# Chapters 6–8 — Interconnect, robustness, simulation

## 6. Wires

On a modern die the wire is often slower than the gate.

- Unbuffered wire: \(R\) and \(C\) both grow with length → delay \(\propto L^2\)
- Repeaters every few hundred microns → delay \(\propto L\)
- **Elmore** delay of an RC tree: sum, along the path, of each resistance times the downstream cap

Coupling cap to a neighbor makes the delay data-dependent (crosstalk). A victim with a rising aggressor looks slower.

**CLK:** clock wires are an RC tree that must be *balanced* (H-tree, MMM, DME), not merely short. See the NPTEL clock notes.

**FAIL:** closing timing before route, on estimated RC. The detour after route doubles L.

## 7. Robustness

| Effect | What breaks | What you do |
|---|---|---|
| Noise margin | a small input glitch becomes a full output | static CMOS, not a ratioed gate, restores |
| Metastability | async input sampled on the edge | 2-flop synchronizer ([C10-008](rtl/C10-008.v)) |
| Latch-up | parasitic SCR in the well | tap cells, guard rings |
| Electromigration | wire voids over years | wider power straps |
| IR drop | far cell sees a low VDD and misses setup | power mesh, not a tree |
| Antenna | long metal on a gate during fab punches oxide | diode or a jump to a higher metal |

A 2-flop synchronizer is for **one bit**. A multi-bit bus needs a handshake or a FIFO with gray pointers. Sampling 8 unrelated bits through 8 synchronizers does not make one coherent byte.

## 8. Simulation — three tools, three questions

| Tool | Question it answers |
|---|---|
| SPICE | Will this transistor circuit switch, and how fast, at this V, T? |
| Wafer / Icarus | Does the RTL match the I/O contract on these vectors? |
| Verilator | Same, faster, lint, cycle-accurate C++ |
| OpenSTA | Does every path meet the period, with wire RC? |

The book’s SPICE chapters (DC sweep, transient, .measure) do **not** run inside Wafer. Wafer is the logic contract those transistor nets are supposed to implement.

**Peer rule for every problem in this folder:** write the ports, predict two vectors on paper, then Submit. If the judge disagrees, read FAIL before you look at the solution.
