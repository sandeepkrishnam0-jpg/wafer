# P093 — UART RX 8N1 (1 clk/bit, Wafer cousin)

**Difficulty:** intermediate  
**Wafer lab:** `uart`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,rx
- **O:** data,stb
- **REL:** start+8+stop; stb 1-cycle when byte landed

## Why this RTL

Mate of P021 TX. Same oversampled-by-1 contract as Wafer UART (not 16× baud).

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. sample rx on posedge. start is 0. stop must be 1 or frame is dropped.

## How it fails (sim → silicon)

Feeding TX bits on the wrong edge. Not waiting 10 clocks. Framing error silent (we drop). Wafer: paste DUT, toggle rx each Step.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P093 icarus
./scripts/run_project.sh P093 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **uart** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Shift reg + small FSM. Pad flop (P078) in front in a real chip. STA: shallow.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
