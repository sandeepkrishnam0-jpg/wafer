# From L01–L10 examples to a taped-out chip

This is the **how-to**: take the 1 000 short labs in `learn/levels/` and the 100 projects here, and walk a **real VLSI pipeline** — the same stages NVIDIA and Google use — until you have GDS (or a TinyTapeout shuttle).

You do **not** start by drawing transistors. You start by **proving RTL**.

```
L01 gates ─┐
L02 ALU    ├─ assemble a top (Pxxx) ─ sim (Wafer/Icarus/Verilator)
L03 flops  │         │
L04 FSM    │         ▼
L05 mem    │    SDC 20 ns → Yosys → OpenLane → DRC/LVS → GDS → shuttle
L06 UART   │         │
L07 CPU    │         └─ NVIDIA/Google: Fusion/Innovus/PrimeTime/Calibre/CoWoS
L08 bus    │
L09 TPU PE ┘
L10 SV/SoC ┘
```

## 0. What “tape-out” means here

| You can do | You cannot do in this repo |
|---|---|
| Write RTL + a self-checking `tb.v` | Get a TSMC N2/N3 PDK (NDA) |
| Run Icarus / Verilator / Wafer | Run Fusion Compiler / PrimeTime / Calibre |
| Harden on **SKY130 / IHP130 / GF180** via OpenLane + TinyTapeout | Claim the GDS is a 2 nm GPU |
| Retarget the **same Verilog** if you later have an NDA liberty | Copy NVIDIA’s netlist or CoWoS deck |

Beginner silicon is a **130 nm tile** (~1k gates, 10–50 MHz). That is a real chip. It is not Rubin/TPU. The **process** is the same 15-stage skeleton in [04-pipeline.md](04-pipeline.md).

## 1. Pick a product (three starter chips)

Do not invent a new ISA on day one. Pick one of these, which are already assembled as projects:

| First chip | Projects to copy | Built from examples | What the board shows |
|---|---|---|---|
| **Heartbeat** | **P100** (also P001, P006, P007, P079) | L01 INV/XOR, L03 counter | LED bits + ID `0xA5` + parity |
| **UART SoC** | P021 TX, P093 RX, P023 GPIO, P051 CPU, P052 stub, P073 IO mux | L06 UART, L07 Pico, L08 MMIO | `'A'` on a UART pin, GPIO `0xA5` |
| **Tiny TPU** | P057 PE, P059 2×2, P058 ReLU, P060 quant, P061 acc | L09 systolic PE | A MAC result on GPIO |

P100 is the one you should actually **harden first**. If clocks and reset do not work, a CPU will not teach you anything.

## 2. How the examples map onto a chip

Hardware is IP you **instantiate**, not a C function you call.

| Need on the die | Steal from | Then become project |
|---|---|---|
| Invert / NAND / mux | L01 `ex001`–`ex020` | P001–P003 |
| Adder / ALU | L02 | P004, P005, P053 |
| DFF, counter, enable flop | L03 | P006–P008, P010 |
| FSM | L04 | P030–P031, P038, P098 TAP |
| RAM / FIFO / RF | L05 | P026–P028, P037, P099 BIST |
| UART / SPI / PWM | L06 | P009, P021, P022, P035, P093 |
| PC, decode, tiny CPU | L07 | P048–P052 |
| Wishbone / MMIO / IRQ | L08 | P023–P025, P033, P067 |
| MAC / ReLU / systolic | L09 | P057–P061 |
| Valid/ready, pipe, scoreboard | L10 | P032, P054, P056, P086 |

**Recipe:** copy the `module` body from the example (strip the `` `ifdef SIM `` testbench), rename it `dut` or keep the name and wrap it in a TinyTapeout `top` with `clk`, `rst`, and 8 output pads.

## 3. Prove function *before* layout (all three simulators)

Every `projects/Pxxx/` has:

| File | Role |
|---|---|
| `rtl.v` | Synthesizable DUT (`module dut`) |
| `tb.v` | Self-checking bench for **Icarus** and **Verilator** |
| `README.md` | I/O, WHY, CLK, FAIL, OpenLane notes |
| `sdc.tcl` | 50 MHz clock (or virtual clock if combo) |
| `config.json` | LibreLane / OpenLane / TinyTapeout |

```bash
cd learn/tapeout
./scripts/run_project.sh P100 icarus
./scripts/run_project.sh P100 verilator
./scripts/run_all.sh icarus          # all 100, if iverilog is installed
```

**Wafer:** paste **only** `rtl.v` into the lab named in the README (`blink`, `alu`, `uart`, `pico`, `wishbone`). Do not paste `module tb` — Wafer is an interactive NBA lab, not a `$finish` runner. Reset, then Step until the LED/UART/GPIO contract shows.

If Icarus says `PASS P100` and Verilator agrees and Wafer’s waveform matches the REL line, **then** you are allowed to think about GDS.

## 4. The VLSI pipeline (do this for *every* project)

Copied from industry; tools change, stages do not.

| # | Stage | You | NVIDIA / Google | Typical fail (see each README `FAIL`) |
|---|---|---|---|---|
| 0 | Spec | I/O/REL in the README | Arch spec | `we` vs `valid` mismatch |
| 1 | RTL | `rtl.v` | SV IP | Latch, combo loop, blocking in posedge |
| 2 | Sim | Icarus / Verilator / Wafer | VCS + UVM farm | Sample on the launch edge; missing rst → X |
| 3 | Lint | `verilator --lint-only` | Spyglass | UNOPTFLAT, width |
| 4 | SDC | `sdc.tcl` period 20 | thousands of clocks | Wrong period; missing I/O delay |
| 5 | Synth | Yosys | Fusion Compiler | Inferred latch; `$mul` too wide |
| 6 | Gate sim | netlist + same TB | VCS + SDF | Hold only shows up with SDF |
| 7 | Floorplan | `DIE_AREA` 160×100 µm | PD team | Util >70 % on a TT tile |
| 8 | Place | RePLace | Innovus | Congestion on FIFO muxes |
| 9 | CTS | TritonCTS | CCOpt | **Gated clock AND** (P041) |
| 10 | Route | TritonRoute | NanoRoute | Antenna, shorts |
| 11 | STA | OpenSTA | PrimeTime | Setup on ALU; hold on scan |
| 12 | DRC/LVS | Magic / Netgen | Calibre | Pin names, missing taps |
| 13 | GDS | stream-out | tape-in | Wrong layer map |
| 14 | Package | TT carrier | CoWoS + HBM | Not in RTL |
| 15 | Bring-up | LED / UART | ATE + CUDA/TPU tests | Board `rst` polarity |

OpenLane commands and TinyTapeout Action: [03-open-beginner-flow.md](03-open-beginner-flow.md).

## 5. Worked example — P100 heartbeat as first GDS

1. **Spec.** 8-bit counter on `led`, const ID `0xA5`, parity of the counter. Proves clk, rst, pads.
2. **RTL.** `projects/P100/rtl.v` — L03 counter + L01 XOR + const assign (P079).
3. **Sim.**
   - Icarus/Verilator: `run_project.sh P100 icarus`
   - Wafer **blink** lab: paste RTL, Reset, Step × 8, watch `led` increment.
4. **Lint.** `verilator --lint-only -Wall projects/P100/rtl.v`
5. **SDC.** already in `projects/P100/sdc.tcl` (`create_clock -period 20`).
6. **Synth / P&R.** Point LibreLane at `config.json` (or TinyTapeout Action with `top=dut`, clock `clk`).
7. **STA.** OpenSTA with that SDC. Period 20 ns is 50 MHz — easy on SKY130 for this block.
8. **DRC/LVS.** Magic / Netgen via the flow. Fix pin names, not RTL, 99 % of the time.
9. **GDS → shuttle.** TinyTapeout. When the board arrives: release rst, look for a blinking pin and a constant `0xA5`.

That is a **taped-out chip**. NVIDIA’s first bring-up of a GPU is the same idea with more pins.

## 6. Worked example — UART + Pico SoC

Assemble, don’t rewrite:

| Block | Project | Example origin |
|---|---|---|
| Clock/reset | P006, P039 | L03 |
| UART TX | P021 | L06 / Wafer UART |
| UART RX | P093 | L06 |
| GPIO MMIO | P023 | L08 |
| Tiny CPU | P051 | L07 PicoSoC HELLO |
| Pad mux | P073 | TinyTapeout IO |

Top-level sketch (you write this wrapper once; keep each block’s `dut` as a named instance):

```verilog
module top(input clk, input rst, output uart_tx, output [7:0] gpio);
  // instantiate P051 as cpu, P021 as uart, P023 as gpio_regs…
endmodule
```

Re-use **each block’s `tb.v`** first (unit tests). Then write one SoC bench: reset, wait N clocks, expect GPIO `0xA5` and a captured `'A'`. That SoC bench is what NVIDIA would call a “bring-up test”; theirs is a warehouse of them.

STA: the critical path is ROM+ALU (P051 README). If 20 ns fails on SKY130, drop to 40 ns or insert P054’s pipeline flop.

## 7. Worked example — 2×2 TPU cartoon

P057 is one weight-stationary PE (Google MXU cell). P059 is four of them without full systolic chaining — teaching. A “real” tiny TPU would:

1. Instantiate a grid of P057 with `a_out` → neighbor `a`, `psum_out` → neighbor `psum_in`.
2. Drain through P058 ReLU and P060 quantize.
3. MMIO-map weights via P023.
4. Host CPU P051 kicks `load_w` then streams activations.

You will **not** fit a 256×256 MXU on TinyTapeout. You will fit 2×2 int8 if you are careful with area (P059 README). NVIDIA’s tensor core is the same dataflow with different compilers and NDA SRAM.

## 8. Incorporating “all nanometer chips”

The Verilog does not mention nanometers. A counter is a counter on SKY130 and on TSMC N2.

| What you change | 130 nm (beginner) | 3 nm / 2 nm (NVIDIA/Google) |
|---|---|---|
| Liberty / LEF | Open PDK | NDA |
| Clock period in `sdc.tcl` | 20 ns (50 MHz) | ~0.3–1 ns, many clocks |
| Memories | FF arrays or OpenRAM | compiled SRAM + ECC (P063/P099) |
| Clock gate | **Never** `clk & en` (P041) | ICG *cell* from the PDK |
| Pipeline | optional | required on the same combo cone |
| Power | one rail | UPF + ISO cells (P097) |
| Package | TT / QFN | CoWoS + HBM |

Procedure if you later have an N3 PDK: **keep `rtl.v` and `tb.v`**, swap tech files, re-STA, add flops or relax the period, re-run the **same** bench. Details: [05-nodes-and-rtl.md](05-nodes-and-rtl.md), [01-nodes-2026.md](01-nodes-2026.md).

## 9. Why projects fail (read this before silicon)

Failures are listed on **every** project README under **How it fails**. Cross-cutting list:

| When | Symptom | Cause | Fix |
|---|---|---|---|
| Sim | X on `q` | no reset / rst too short | hold rst ≥ 1 posedge |
| Sim | PASS locally, Wafer looks wrong | pasted `tb` into Wafer, or combo vs NBA | paste `rtl.v` only |
| Sim | TB `$fatal` | sampled on launch posedge | sample on **negedge** (our TBs do) |
| Lint | UNOPTFLAT | combo loop | don’t write `assign q=~q` (P072) |
| Synth | latch inferred | missing `default` in `always @(*)` | add default |
| CTS | glitchy clock | `assign gclk = clk & en` | P008 enable or PDK ICG (P041 is the anti-pattern) |
| STA setup | path negative slack | combo ALU/MAC too deep | pipeline (P054) or slower clock |
| STA hold | scan/CTS | min-delay | delay cells, not RTL |
| CDC | “works in sim” | 1FF async (P077) | 2FF (P039) + gray pointers (P042) |
| Silicon | dead chip | board rst polarity, no clk | P100 heartbeat first |
| Silicon | rare bit errors | SEU / metastability | TMR P095, lockstep P090, ECC P063 |

Wafer and Icarus **cannot** catch DRC. A green `PASS P004` is necessary and **not sufficient**.

## 10. NVIDIA / Google vs you (same movie, different budget)

| | You (this folder) | NVIDIA GPU / Google TPU |
|---|---|---|
| First silicon | TinyTapeout 130 nm | TSMC N4/N3/N2 + CoWoS |
| Unit test | `tb.v` here | UVM + emulation |
| Interactive NBA | **Wafer** | fsdb + Verdi |
| Synth/P&R | Yosys + OpenROAD | Fusion / Innovus |
| STA | OpenSTA | PrimeTime, 20+ corners |
| DFT | P064 scan, P098 TAP, P099 BIST | full scan + MBIST + IJTAG |
| Signoff | Magic / Netgen | Calibre + IR/EM + aging |

Read [02-nvidia-google.md](02-nvidia-google.md) for the company-shaped version of the same table.

## 11. Checklist before you call it a chip

- [ ] Unit TB PASS on Icarus **and** Verilator
- [ ] Wafer waveform matches REL (if the subset allows)
- [ ] `verilator --lint-only` clean (or understood waivers)
- [ ] SDC has a clock (or virtual clock) and I/O delay
- [ ] No `clk & en` on a clock tree
- [ ] Async inputs go through 2FF (P039)
- [ ] OpenLane `DESIGN_NAME=dut`, pins match the board
- [ ] DRC/LVS clean
- [ ] Bring-up plan: what LED/UART byte means “alive” (P100 / P075)

Then you tape out. Then you start the next project on the same skeleton.
