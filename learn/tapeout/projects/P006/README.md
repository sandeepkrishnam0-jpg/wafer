# P006 — D-flop with sync reset (standard cell FF)

**Difficulty:** beginner  
**Wafer lab:** `blink`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,d
- **O:** q
- **REL:** q<=0 if rst else q<=d at posedge

## Why this RTL

The storage element the whole PDK is built around. Sync reset maps everywhere.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

## How it fails (sim → silicon)

No rst → X. Async in RTL but lib pin unused. Sampling q on the launch edge (TB race). Hold fail after CTS on scan.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P006 icarus
./scripts/run_project.sh P006 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **blink** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Maps to dfxtp/dfrtp. CTS endpoint. Hold: router may insert delay. Don't gate clk here.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
