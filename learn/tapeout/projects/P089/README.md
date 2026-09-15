# P089 — Power-on counter (trim cycles)

**Difficulty:** advanced  
**Wafer lab:** `blink`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst
- **O:** ready
- **REL:** ready after 8 clocks from rst release

## Why this RTL

PLL lock stand-in. Don't start UART before ready.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. ready is 0 during rst and 8 cycles after.

## How it fails (sim → silicon)

Firmware ignoring ready. Count too small at slow boards / too big at GHz (cycles ≠ seconds).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P089 icarus
./scripts/run_project.sh P089 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **blink** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Again: cycle counts are clock-dependent — retune per node target freq.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
