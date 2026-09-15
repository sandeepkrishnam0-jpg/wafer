# P041 — Illegal ICG (clk AND en) — hazard demo

**Difficulty:** advanced  
**Wafer lab:** `no`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,en
- **O:** gclk
- **REL:** gclk=clk&en  **do not tape this out as a clock**

## Why this RTL

Exists to show WHY NVIDIA uses a latch-AND ICG cell from the PDK.

## Clock

gclk is a glitchy AND, not a clock tree. Combo.

## How it fails (sim → silicon)

If en falls while clk=1, runt pulse clocks flops extra. Hold/setup chaos. THIS IS THE BUG — replace with P008 clock enable or a real ICG .lib cell.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P041 icarus
./scripts/run_project.sh P041 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **no** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** SDC should never create_clock on gclk from this RTL. OpenLane may still route it — don't.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
