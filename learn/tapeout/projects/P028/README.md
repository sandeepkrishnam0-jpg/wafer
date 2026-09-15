# P028 — Register file 8×8 1W2R

**Difficulty:** intermediate  
**Wafer lab:** `pico`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,we,wa,ra1,ra2,wd
- **O:** rd1,rd2
- **REL:** CPU RF

## Why this RTL

PicoSoC-style RF. Bypass not included (same-cycle read of wa is old).

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. reads combo.

## How it fails (sim → silicon)

wa==ra1 write: TB expecting new data this cycle fails. x0 tied 0 not modeled.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P028 icarus
./scripts/run_project.sh P028 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **pico** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** 64 FFs + two read muxes — congestion. Real CPU uses SRAM RF at N3.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
