# Learn HDL with Icarus, Verilator, and Wafer

Textbook-style notes plus **10 difficulty levels**, each with **100 short RTL examples**.  
Topics: **HDL, VLSI, FPGA, ASIC, SoC, CPU, TPU**, from a 1-bit AND to a tiny systolic SoC.

This folder is a *guide*. It does not replace [Icarus](https://steveicarus.github.io/iverilog/usage/simulation.html), [Verilator](https://veripool.org/guide/latest/example_cc.html), or Wafer’s [MANUAL.md](../MANUAL.md). It shows **when** to use each tool and **how inputs become outputs**.

---

## Index

1. [How to read this guide](00-index-and-method.md)
2. [Icarus Verilog (`iverilog` + `vvp` + GTKWave)](tools/icarus.md)
3. [Verilator (lint + C++ / `--binary`)](tools/verilator.md)
4. [Wafer (browser SoC lab)](tools/wafer.md)
5. [Compare the three simulators](tools/compare.md)
6. [HDL → FPGA / ASIC / VLSI flow](tools/vlsi-fpga-asic.md)
7. [SoC, CPU, TPU — what the blocks are](tools/soc-cpu-tpu.md)
8. [How to run any example](tools/how-to-run.md)
9. [Clock, reasons, and failure analysis](tools/clock-and-failure.md) — **answer key**
10. **Levels (100 examples each)** — each level has `ANSWERS.md`

| Level | Theme | Typical I → O |
|---|---|---|
| [1](levels/L01/README.md) | Gates & 1-bit combo | `a,b` bits → `y` |
| [2](levels/L02/README.md) | Wider combo / ALU | buses → sum, flags |
| [3](levels/L03/README.md) | Flops, counters, shifters | `clk,d` → `q` next cycle |
| [4](levels/L04/README.md) | FSMs | inputs + state → `state', out` |
| [5](levels/L05/README.md) | RAM, ROM, FIFO, RF | addr/data/we → stored bits |
| [6](levels/L06/README.md) | UART, SPI, PWM, GPIO | serial/timing → bytes / pins |
| [7](levels/L07/README.md) | CPU datapath & tiny cores | instruction → PC, RF, mem |
| [8](levels/L08/README.md) | Buses & SoC glue | addr/data/we → MMIO slaves |
| [9](levels/L09/README.md) | FPGA / ASIC / TPU PE | activations, weights → MAC / psum |
| [10](levels/L10/README.md) | Advanced SV SoC | parameterized tiles, assertions |

11. [Worked mini-projects](projects/README.md)
12. **[Tape-out: examples → real VLSI chip](tapeout/README.md)** — NVIDIA/Google pipeline, 2026 nm nodes, **100 projects** with TBs for Icarus / Verilator / Wafer
13. **[NPTEL IIT Kharagpur — VLSI Physical Design](nptel-iitkgp-vlsi-pd/README.md)** — companion notes for Prof. Indranil Sengupta’s 12-week / 64-lecture course (partition → GDS, STA, DRC, DFT, low power)
14. **[Learn problems (LeetCode-style judge)](problems/README.md)** — 999 in-app RTL problems generated from the 10 levels; stub in, Submit vs hidden golden. **[Plain-language why / math / solution](plain/README.md)** for every problem.
15. **[CMOS VLSI, 4th-edition companion](cmos-vlsi-4e/README.md)** — original notes on the Weste & Harris outline, plus code problems `Cxx` with solutions in `rtl/` and in [plain/cmos.md](plain/cmos.md)
16. **[HDL lessons](lessons/README.md)** — Verilog, SystemVerilog, and coding rules. Existing labs and level RTL are not modified. New paste-in sheets live in [lessons/examples](lessons/examples/README.md).

Start tape-out at [tapeout/06-from-examples.md](tapeout/06-from-examples.md). Harden **P100** (heartbeat) before a CPU.

---

## One-page rule: inputs and outputs

Hardware is not a function that “returns.” It is **wires that hold values over time**.

```
          combinational                     sequential
   in ──► [ Boolean cloud ] ──► out     in ──► [ DFF ] ──► out
          (same clock tick)                    (next posedge)
```

| Kind | When `out` updates | Example |
|---|---|---|
| `assign` / `always @(*)` | Immediately (zero delay in these labs) | ALU, mux, AND |
| `always @(posedge clk)` | After the rising edge | counter, PC, UART shifter |
| Handshake (`valid`/`ready`) | When both 1 | FIFO, AXI-Lite |
| Systolic PE | One hop per clock | TPU array |

Every example file starts with that contract:

```
// I: list of inputs and what they mean
// O: list of outputs
// REL: how O is computed from I (and clk/rst)
// RUN: iverilog | verilator | wafer
```

---

## Install the CLI tools (optional)

Wafer needs only Node 22 ([INSTALL.md](../INSTALL.md)).

Icarus + GTKWave (event-driven, like Wafer’s queue):

```bash
# Debian/Ubuntu
sudo apt-get install -y iverilog gtkwave
```

Verilator (cycle-accurate C++, lint, fast SoC runs) — see [official getting started](https://veripool.org/guide/latest/example_cc.html):

```bash
sudo apt-get install -y verilator
verilator --version
```

---

## Sources (open notes this guide follows)

- Icarus simulation: <https://steveicarus.github.io/iverilog/usage/simulation.html>
- Verilator `--binary` / C++: <https://veripool.org/guide/latest/example_cc.html>
- PicoSoC (YosysHQ): <https://github.com/YosysHQ/picorv32/tree/master/picosoc>
- Tiny TPU / systolic PE: <https://github.com/tiny-tpu-v2/tiny-tpu>, <https://github.com/Alanma23/tinytinyTPU>
- ETH Zürich VLSI lectures: <https://vlsi.ethz.ch/wiki/VLSI_Lectures>
- NPTEL IIT Kharagpur *VLSI Physical Design* (Prof. Indranil Sengupta): <https://nptel.ac.in/courses/106105161> — notes in [nptel-iitkgp-vlsi-pd/](nptel-iitkgp-vlsi-pd/README.md)
- Wally RISC-V SoC textbook (ASEE): HDL + Verilator + FPGA

Examples here are **original teaching RTL**, not copies of those repos.
