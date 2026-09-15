# P099 — SRAM BIST March-C toy (4×8)

**Difficulty:** advanced  
**Wafer lab:** `wishbone`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,go
- **O:** fail,done
- **REL:** write 0.. then read 0; fail if mismatch

## Why this RTL

Production test. NVIDIA BIST engines are this algorithm on compiled SRAMs. Teaching: 4 words, data 8'h00 then 8'hFF.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. go is a pulse; done sticks until rst. Checker uses the same clock as the array (no CDC).

## How it fails (sim → silicon)

Checking during the write cycle (data not yet in array). go level-held retriggering. Too few patterns (real March C- has ↑w0 ↑r0w1 …).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P099 icarus
./scripts/run_project.sh P099 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **wishbone** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** RAM as FFs here (OpenRAM at 130 nm for density). At N3 this is a memory compiler + MBIST IP, same algorithm.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
