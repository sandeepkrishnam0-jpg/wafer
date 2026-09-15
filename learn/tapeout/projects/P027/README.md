# P027 — 16×8 RAM (async read)

**Difficulty:** intermediate  
**Wafer lab:** `wishbone`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,we,addr,wdata
- **O:** rdata
- **REL:** write posedge; combo read

## Why this RTL

FPGA BRAM is often sync read (extra cycle) — mismatch if you port this blindly.

## Clock

Write @ posedge. Read same cycle may be OLD until NBA. Silicon SRAM wrapper differs per node.

## How it fails (sim → silicon)

Async read + write same addr TB race. X if no initial on Icarus without loop.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P027 icarus
./scripts/run_project.sh P027 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **wishbone** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** 16×8=128 FFs. OpenRAM on SKY130 for larger. N3: compiled SRAM + BIST (P099).

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
