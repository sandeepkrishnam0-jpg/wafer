# P044 — Watchdog timer

**Difficulty:** intermediate  
**Wafer lab:** `blink`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,kick
- **O:** bite
- **REL:** counts down; kick reloads; bite if 0

## Why this RTL

SoC safety. NVIDIA GPU has many cousins (SM hang detect).

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

## How it fails (sim → silicon)

kick never from firmware → false reset. Too short timeout at 50 MHz vs 1 GHz (reload value is in **cycles**, retune per node).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P044 icarus
./scripts/run_project.sh P044 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **blink** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Timeout constant is node/clock dependent — SDC period does not change the count.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
