# P004 — 4-bit adder with carry (ALU slice)

**Difficulty:** beginner  
**Wafer lab:** `alu`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** a,b,cin
- **O:** s,cout
- **REL:** {cout,s}=a+b+cin

## Why this RTL

Datapath leaf of every CPU/TPU. `{cout,s}` keeps overflow.

## Clock

No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

## How it fails (sim → silicon)

Using 4-bit `s=a+b` and ignoring cout — wrap. Cin not tied 0.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P004 icarus
./scripts/run_project.sh P004 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **alu** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Combo depth 4 FA. On 130 nm @50 MHz OK. On GHz N2 you pipeline this (P054).

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
