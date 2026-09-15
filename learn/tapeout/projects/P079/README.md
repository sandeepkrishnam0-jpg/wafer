# P079 — Constant ID register (JEDEC-style toy)

**Difficulty:** beginner  
**Wafer lab:** `alu`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** none
- **O:** id[7:0]
- **REL:** id=0xA5 chip signature

## Why this RTL

Bring-up: read a known ID. Google/NVIDIA fuse real chipids; we hardcode.

## Clock

No clock. ID is metal/const in GDS.

## How it fails (sim → silicon)

Synth must not optimize the port away (keep output). If you `assign id=0` some flows strip it — use a keep attribute in real PDKs.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P079 icarus
./scripts/run_project.sh P079 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **alu** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** No clock. Tie to MMIO in P023.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
