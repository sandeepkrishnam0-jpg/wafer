# P097 — Power-domain isolation clamp

**Difficulty:** advanced  
**Wafer lab:** `no`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,iso,d
- **O:** q
- **REL:** when iso=1 output clamps 0; else flop

## Why this RTL

UPF cousin. NVIDIA/Google multi-rail chips clamp crossing nets so a powered-down island does not X-flood.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. iso is a *level* from a controller, not a clock. Clamp is combo after the flop (or a dedicated ISO cell in the PDK).

## How it fails (sim → silicon)

Forgetting iso on a real UPF flow → X in sim, sneak current in silicon. Using iso as reset (different spec). Combo AND on clk (that's P041, illegal).

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P097 icarus
./scripts/run_project.sh P097 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **no** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** At 130 nm you may skip UPF. At N3 this cell is mandatory at island borders. Don't synthesize the AND; map don't-touch ISO in a real PDK.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
