# P049 — Pico-like instruction decode

**Difficulty:** advanced  
**Wafer lab:** `pico`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** ir[15:0]
- **O:** op,rd,rs,rt,imm
- **REL:** bitfields

## Why this RTL

Must match boot ROM packing. Wafer PicoSoC slices.

## Clock

Combo decode. PC flop is elsewhere (P048).

## How it fails (sim → silicon)

Wrong slice on LDI imm. No clock — bugs are silent wrong ops.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P049 icarus
./scripts/run_project.sh P049 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **pico** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Combo. STA into ALU/RF muxes.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
