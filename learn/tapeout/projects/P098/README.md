# P098 — JTAG TAP FSM (IEEE 1149.1 toy: TLR/RTI/Shift-DR)

**Difficulty:** advanced  
**Wafer lab:** `no`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,tms
- **O:** state[1:0],tdo
- **REL:** 0=reset 1=idle 2=shift-DR 3=update-DR

## Why this RTL

Board test / DFT. NVIDIA ships a real TAP + scan (P064). This is the state machine only.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. tck is clk. TMS sampled on posedge (1149.1). We collapse 16 states to 4 teaching states.

## How it fails (sim → silicon)

Wrong TMS sequence (need 5×1 to reset in real TAP; we rst pin instead). Shifting on the wrong edge vs TDO.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P098 icarus
./scripts/run_project.sh P098 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **no** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** 4 flops + combo next-state. STA easy. Don't use tck as data (it's the clock).

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
