# P039 — 2FF synchronizer (CDC)

**Difficulty:** advanced  
**Wafer lab:** `no`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,async_in
- **O:** sync
- **REL:** sync is async delayed 2 clocks

## Why this RTL

Every NVIDIA/Google chip has thousands. Single-bit only.

## Clock

Output valid after **two** posedges. Never 2FF a bus bit-wise (use gray + P043).

## How it fails (sim → silicon)

One FF only. Checking after one edge. Using async_in as a clock.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P039 icarus
./scripts/run_project.sh P039 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **no** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Place FFs close. set_false_path -from async_in except the first FF. Max delay on that net.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
