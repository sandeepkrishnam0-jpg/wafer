# Beginner tape-out (OpenLane, OpenROAD, TinyTapeout)

This is the flow you can actually run without an NDA.

## Tools ([OpenLane architecture](https://openlane.readthedocs.io/en/latest/flow_overview.html))

1. **Yosys + ABC** — RTL → gate netlist in SKY130 (or GF180/IHP) cells  
2. **OpenSTA** — timing on that netlist  
3. **OpenROAD** — floorplan, IO, PDN, tapcells, global/detail place, CTS, route, SPEF  
4. **Magic / KLayout** — GDS + DRC  
5. **Netgen** — LVS  
6. **TinyTapeout GitHub Action** — harden a *tile* in the cloud if you do not want Docker locally  

OpenROAD advertises RTL→GDS in ~24 h, 600+ shuttles historically (SKY130/GF12 research). Google-funded Efabless MPWs ended; **TinyTapeout**, **ChipFoundry**, **wafer.space (GF180)** are the 2026 student on-ramps.

## Commands (sketch)

```bash
# 1) prove RTL (always first)
cd learn/tapeout
./scripts/run_project.sh P004 icarus
./scripts/run_project.sh P004 verilator

# 2) optional FPGA cousin
# yosys -p 'synth_ice40 -top dut' projects/P004/rtl.v

# 3) OpenLane (Docker; SKY130)
# ./flow.tcl -design P004
```

A TinyTapeout `config.json` is just: top module name, clock port, source files. The Action runs LibreLane/OpenLane for you.

## What “beginner silicon” allows

- Clock ~10–50 MHz (not 3 GHz)  
- Combinational depth must meet the TT clock (keep `assign` clouds small — L01–L02 size is fine; a combo 32×32 mul may miss timing on 130 nm at 50 MHz)  
- IO: a handful of pins. Mux your UART/GPIO onto `uo_out`  
- Reset: **sync reset** preferred (our L03 style). Async reset needs a synchronizer (P039)  

## Failures unique to this path

| Stage | Typical fail | Why |
|---|---|---|
| Synth | `latch inferred` | missing `default` in `always @(*)` |
| Synth | `can't map $mul` | too-wide combo mul; pipeline it (L09 MAC) |
| Floorplan | `core too small` | FIFO/RAM as flops explode area — use OpenRAM or shrink depth |
| Place | congestion | 2×2 systolic + RF in one tiny TT tile |
| CTS | no clock | you used combo `clk&en` (P041 ICG hazard) as the chip clock |
| Route | DRC antenna | long metal; flow inserts diodes |
| STA | setup | combo ALU too deep; add a flop (L03) |
| STA | hold | scan/CTS; flow inserts delay cells |
| LVS | pin mismatch | TB port not on the layout; `inout` vs `output` |
| Post-silicon | nothing toggles | forgot to release `rst` on the demo board; same as Wafer |

Wafer/Icarus **cannot** catch DRC. Passing `run_project.sh P004 icarus` is necessary and **not sufficient** for GDS.
