# P078 — Output registered UART bit (pad flop)

**Difficulty:** intermediate  
**Wafer lab:** `uart`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,tx_i
- **O:** tx_o
- **REL:** extra flop before pad — I/O delay control

## Why this RTL

OpenLane output delay; NVIDIA has output DDR PHYs. Same idea: flop at the edge.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. tx_o is tx_i delayed 1.

## How it fails (sim → silicon)

Forgetting this and missing output delay in SDC. Extra latency vs Wafer UART (add 1 bit time).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P078 icarus
./scripts/run_project.sh P078 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **uart** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Place near pad. set_output_delay relative to clk.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
