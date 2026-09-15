# P052 — SoC stub HELLO-A + GPIO 0xA5

**Difficulty:** advanced  
**Wafer lab:** `pico`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst
- **O:** gpio,uart_char,uart_stb
- **REL:** ROM stepper: 'A' then gpio=A5

## Why this RTL

Wafer PicoSoC contract in 4 states. Bring-up signature.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. uart_stb is 1-cycle — TB must catch the edge.

## How it fails (sim → silicon)

Sampling uart only at the end. rst skipped. Matching Wafer printable filter.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P052 icarus
./scripts/run_project.sh P052 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **pico** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Integrate P021 for real tx pad. TT: uart_stb+char on uo_out mux.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
