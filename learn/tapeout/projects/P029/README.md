# P029 — Combo ROM boot vectors (IMEM)

**Difficulty:** intermediate  
**Wafer lab:** `pico`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** addr[2:0]
- **O:** data[15:0]
- **REL:** constant mux — Pico HELLO cousin

## Why this RTL

initial/case ROM. Synth to mux/const. Not a flash.

## Clock

No clock. CPU PC flop selects the row.

## How it fails (sim → silicon)

X addr → X fetch → CPU death. Wrong endian of 16-bit ISA.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P029 icarus
./scripts/run_project.sh P029 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **pico** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** No clock. Maps to CBs. Don't put 32 KiB of this in combo.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
