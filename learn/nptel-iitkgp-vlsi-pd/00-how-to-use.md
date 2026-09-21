# How to use these NPTEL notes with Wafer

## 1. What the videos are, what they are not

Prof. Sengupta’s course is a **CAD-algorithm** course. It teaches *how a
physical-design tool thinks*: graphs, cost functions, maze search, slack.
It does **not** teach SystemVerilog, and it does not run OpenLane.

Wafer is the opposite half: a **Verilog-2001 subset simulator** plus 100
tape-out DUTs. Together:

| You want to… | Watch | Then open |
|---|---|---|
| Understand *why* placement exists | L11–L14 | [week-02](week-02-partition-floorplan-place.md) + P100 die view |
| Debug a setup fail | L32–L37 | [week-06](week-06-sta.md) + any `sdc.tcl` |
| Understand DRC errors | L45 | [week-08](week-08-interconnect-drc.md) |
| Add scan / BIST | L53–L57 | [week-10](week-10-dft-bist.md) + P064 |
| Cut dynamic power | L58–L63 | [week-11-12](week-11-12-low-power.md) + P041 |

## 2. One sitting per week

Each week file is meant to be read **after** the corresponding lectures,
not instead of them. Pattern:

1. Watch the week (2–4 hours of video).
2. Read the week file once. Recite the boxed formulas out loud.
3. Do the 4–6 exam questions at the bottom without looking.
4. Open the **WAFER** project listed and toggle inputs until the FAIL
   note in that project README matches the lecture.

## 3. Map: lecture topic → tape-out project

| Topic | Lectures | Project to run in the app |
|---|---|---|
| Combo cloud, no clock | L1–L2 | P001 invert, P002 AND |
| Flops / reset | L24–L26 | P011 counter, P100 heartbeat |
| Clock gating | L27–L30, L58 | P041 ICG (legal vs `clk & en`) |
| UART / SoC glue | L2 structural | P021 UART TX |
| Valid/ready | L6 PD constraints | P051 handshake |
| Scan flop | L54 | P064 |
| TPU PE / MAC | L41 performance | P057–P061 |
| DRC / antenna | L45 | any Pxxx `config.json` + handbook DRC |
| STA period 20 ns | L32 | every `sdc.tcl` |

## 4. What “physical design automation” actually means

A netlist is a **hypergraph**: vertices = cells, hyperedges = nets.
Every algorithm in weeks 2–8 is an optimisation on that hypergraph
subject to:

- geometric rules (DRC — week 8)
- a clock period (STA — week 6)
- a power budget (weeks 11–12)

If you remember only one sentence from the course:

> Physical design is NP-hard graph optimisation whose cost function is
> **wirelength + congestion + skew + IR-drop**, constrained by **DRC
> and setup/hold**.

## 5. Honest limits

- The course uses **λ-based MOSIS rules** (Mead–Conway). OpenLane on
  SKY130 uses **nanometer DRC decks** in Magic/KLayout. Same idea,
  different numbers.
- Clock-tree algorithms in the videos (H-tree, MMM, DME) are the
  ancestors of TritonCTS / CCOpt. You will not type DME by hand.
- Testing weeks assume **stuck-at**. Delay-fault and cell-aware ATPG
  used in 2026 foundries are extra.
- There is **no N2/N3 PDK** in this repo. Algorithms port; Liberty and
  LEF do not. See [tapeout/05-nodes-and-rtl.md](../tapeout/05-nodes-and-rtl.md).
