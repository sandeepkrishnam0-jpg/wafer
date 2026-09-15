# One VLSI pipeline — applied to all 100 projects

Every `projects/Pxxx` walks **the same stages**. Only the RTL and the SDC period change. This is also the NVIDIA/Google skeleton.

```
0 Spec / I-O contract
1 RTL (this repo)
2 Sim: Wafer → Icarus → Verilator
3 Lint / CDC / reset review
4 Constraints (SDC): clock, input/output delay, false paths
5 Synthesis (Yosys or Fusion Compiler)
6 Gate-level sim (optional, same TB + `timescale` + SDF later)
7 Floorplan (area, IO, PDN, tap/decap)
8 Place
9 CTS (clock tree)
10 Route
11 SPEF + STA (setup/hold, all corners you have)
12 DRC + LVS + antenna
13 GDS / oasis → foundry
14 Package + board
15 Bring-up (the TB’s $display becomes a UART byte on a scope)
```

## Stage × what you do × how it fails (every project)

| # | Stage | You (OpenLane) | NVIDIA/Google | How **any** Pxxx fails here |
|---|---|---|---|---|
| 0 | Spec | Project README `I/O/REL` | Arch spec, µarch RAS | Ambiguous `we` vs `valid` — TB and DUT disagree |
| 1 | RTL | `rtl.v` | SV IP | Latch, combo loop, blocking in posedge (see `FAIL:` on the file) |
| 2 | Sim | Icarus/Verilator/Wafer | VCS farm | TB samples on the launch posedge; X from missing reset |
| 3 | Lint | `verilator --lint-only` | Spyglass | `UNOPTFLAT`, undriven, width | 
| 4 | SDC | `create_clock -period 20 clk` | thousands of clocks | Wrong period; missing `set_input_delay` → STA lies |
| 5 | Synth | Yosys | Fusion | Infers latch; maps `$div` to huge combo; async reset not in lib |
| 6 | GL sim | iverilog netlist+TB | VCS + SDF | Hold fail only with SDF; without SDF you think it works |
| 7 | Floorplan | `DIE_AREA` | team of PD engineers | Util>70% on TT tile; no tapcells → latchup risk |
| 8 | Place | RePLace | Innovus | Congestion on FIFO muxes |
| 9 | CTS | TritonCTS | CCOpt | Using gated-glitch clock (P041) |
| 10 | Route | TritonRoute | NanoRoute | DRC shorts; antenna |
| 11 | STA | OpenSTA | PrimeTime | Setup on ALU; hold on scan; IR not modeled in our open flow by default |
| 12 | DRC/LVS | Magic/Netgen | Calibre | Pin names; decap missing; well ties |
| 13 | GDS | stream-out | tape-in | Wrong layer map for the foundry |
| 14 | Package | TT carrier | CoWoS | Bond-wire vs BGA — not in RTL |
| 15 | Bring-up | LED/UART | ATE + CUDA/TPU tests | Board `rst` polarity; UART baud not 1-bit-per-clk like Wafer |

## How to run sim for every project

```bash
learn/tapeout/scripts/run_project.sh P0NN icarus
learn/tapeout/scripts/run_project.sh P0NN verilator
# Wafer: see projects/P0NN/README.md  WAFER: line
```

`rtl.v` + `tb.v` compile together. `` `ifdef SIM `` is already on in the script via `-DSIM`.

## SDC snippet (copy into any project)

```tcl
create_clock -name clk -period 20 [get_ports clk]   ;# 50 MHz — TT-friendly
set_input_delay  2 -clock clk [all_inputs]
set_output_delay 2 -clock clk [all_outputs]
set_false_path -from [get_ports rst]
```

Tighten `period` as you go down nodes in *fantasy* STA (you do not have N2 Liberty). On SKY130, 20 ns is a reasonable first clock for P001–P040. Deep combo (wide MAC) may need 40 ns or a pipeline flop.

## Gate-level note

After Yosys:

```bash
yosys -p 'read_verilog rtl.v; synth -top dut; write_verilog netlist.v'
iverilog -DSIM -o g.vvp netlist.v tb.v   # cells must be in a sim library
```

Without the SKY130 verilog models, skip GL sim. Functional TB on RTL is still mandatory.
