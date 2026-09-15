# P038 — Traffic-light FSM (timer)

**Difficulty:** intermediate  
**Wafer lab:** `blink`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst
- **O:** r,y,g
- **REL:** R-G-Y timed

## Why this RTL

On-chip sequencer. Off-by-one timer.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

## How it fails (sim → silicon)

Timer increments the cycle you switch → first state short. Outputs not one-hot if decode wrong.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P038 icarus
./scripts/run_project.sh P038 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **blink** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Few flops. Pads r,y,g.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
