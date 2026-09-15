# P060 — Quantize 16→8 sat+shift

**Difficulty:** advanced  
**Wafer lab:** `no`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** x[15:0]
- **O:** q[7:0]
- **REL:** sat(x>>>4) to int8

## Why this RTL

TPU/NVIDIA tensor scale. Combo.

## Clock

No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

## How it fails (sim → silicon)

>>> arithmetic vs >> logical. Sat bounds ±128/127.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P060 icarus
./scripts/run_project.sh P060 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **no** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** After MAC. STA with P057/P058.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
