# P092 — 4×4 combinational multiplier

**Difficulty:** intermediate  
**Wafer lab:** `alu`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** a[3:0],b[3:0]
- **O:** y[7:0]
- **REL:** y=a*b unsigned

## Why this RTL

Datapath leaf of a tiny TPU/ALU. L02 width. On 130 nm this is the STA poster child.

## Clock

No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

## How it fails (sim → silicon)

Treating 4×4 as 4-bit result (truncation). Signed * on unsigned ports. Checking y the same delta as inputs with a flop in the way (there is none).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P092 icarus
./scripts/run_project.sh P092 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **alu** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Array of AND+adders. 50 MHz SKY130 usually OK. GHz N2: pipeline (P054) or DSP. TinyTapeout: fine.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
