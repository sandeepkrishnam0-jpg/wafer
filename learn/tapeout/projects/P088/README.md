# P088 — One-bit ECC odd parity on 4-bit nibble

**Difficulty:** intermediate  
**Wafer lab:** `alu`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** d[3:0]
- **O:** p
- **REL:** odd parity

## Why this RTL

SEC Hamming would be P096-class; this is the bit.

## Clock

No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

## How it fails (sim → silicon)

Even vs odd. Using on a clock.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P088 icarus
./scripts/run_project.sh P088 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **alu** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Xor tree.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
