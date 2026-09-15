# P001 — Inverter (tie to a TT LED)

**Difficulty:** beginner  
**Wafer lab:** `alu`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** a
- **O:** y
- **REL:** y=~a

## Why this RTL

Smallest legal digital cell after buffers. Synthesizes to one INV in any PDK.

## Clock

No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

## How it fails (sim → silicon)

Driving y as if it stored a value. Leaving a=X. Using it as a clock (glitchy).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P001 icarus
./scripts/run_project.sh P001 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **alu** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Area trivial. Antenna on a long `y` route to the pad. Input delay vs virtual clock.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
