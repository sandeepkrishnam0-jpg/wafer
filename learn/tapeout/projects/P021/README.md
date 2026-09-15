# P021 — UART TX 8N1 (Wafer UART as silicon)

**Difficulty:** intermediate  
**Wafer lab:** `uart`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,start,data
- **O:** tx,busy
- **REL:** 10-bit shift; idle tx=1; start bit 0

## Why this RTL

First serial bring-up on a TT board. Same RTL as L06/Wafer.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. Lab baud = 1 bit/clk. Real silicon: put P022 baud tick in front.

## How it fails (sim → silicon)

Sample tx on the start posedge (still 1). start while busy dropped. LSB vs MSB. PCB UART needs a real baud clock.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P021 icarus
./scripts/run_project.sh P021 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **uart** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** 10 flops + nibble counter. IO: tx pad. STA easy at 50 MHz.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
