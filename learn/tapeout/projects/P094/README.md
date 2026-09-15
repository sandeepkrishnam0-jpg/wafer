# P094 — GPIO pad with output-enable (tri-state)

**Difficulty:** intermediate  
**Wafer lab:** `wishbone`  
**Nodes:** rtl-portable to any digital node. Beginner tape-out: SKY130 / IHP130 / GF180 @ ≤50 MHz (TinyTapeout). Industry retarget: swap Liberty/LEF (N4/N3/N2 NDA) and re-STA; add pipeline flops if setup fails. FPGA: same RTL via Yosys/nextpnr.

## I / O / contract

- **I:** clk,rst,oe,drv
- **O:** pad,sample
- **REL:** oe=1 drives pad; oe=0 Hi-Z; sample<=pad

## Why this RTL

How a real pin works. NVIDIA GPIO banks are this × hundreds + schmitt + pull.

## Clock

All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. TB must drive pad when oe=0 (pull-up model: we drive from TB).

## How it fails (sim → silicon)

Two drivers (DUT+TB both driving). Leaving pad Z and expecting 1. Using pad as clock.

## Verify

```bash
# from learn/tapeout
./scripts/run_project.sh P094 icarus
./scripts/run_project.sh P094 verilator
```

Wafer: paste `rtl.v` (not `tb.v`) into the **wishbone** lab if not `no`. Elaborate / Reset / Step.

## VLSI pipeline (this project)

Spec → RTL (this folder) → Wafer/Icarus/Verilator → verilator --lint-only → SDC 20 ns → Yosys → OpenLane/OpenROAD (fp, place, CTS, route) → OpenSTA → Magic DRC + Netgen LVS → GDS. NVIDIA/Google: same stages, Fusion/Innovus/PrimeTime/Calibre/CoWoS.

**Project-specific P&R notes:** Maps to a GPIO cell in the PDK, not a core AND. OpenLane: pin is inout. Don't STA the Z state.

**SDC:** see `sdc.tcl` (50 MHz default). Combo DUTs use a virtual clock.

**OpenLane / TinyTapeout:** `config.json` in this folder. `DESIGN_NAME=dut`. Clock port `clk` if sequential; else virtual clock. Reset `rst` when present.

TinyTapeout: set `top` to `dut`. Harden in the TT GitHub Action after Icarus/Verilator PASS.
