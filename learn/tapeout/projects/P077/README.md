# P077 — Hold-danger: async input into one flop (bad CDC)

**Difficulty:** advanced  
**Wafer lab:** `no`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,async_in
- **O:** q
- **REL:** 1FF sample — metastability demo (legal RTL, bad CDC)

## Why this RTL

Contrast with P039 (2FF). NVIDIA would never ship this for async buttons.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. q may be metastable — sim will not show that (0/1 only).

## How it fails (sim → silicon)

FAILURE IS SILICON-ONLY: sim passes, chip rarely samples wrong. That's why we still write P039.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P077 icarus
./scripts/run_project.sh P077 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **no** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** set_false_path doesn't fix metastability. Use 2FF.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
