# 1. How to read this guide

## 1.1 Three tools, one language

| Tool | You type | Engine | Best for |
|---|---|---|---|
| **Icarus** | `iverilog` then `vvp` | Event-driven (IEEE 1364) | Testbenches, `#delay`, VCD → GTKWave |
| **Verilator** | `verilator --binary` or `--cc --exe` | Cycle-accurate C++ | Lint, fast SoC, synthesizable SV |
| **Wafer** | Paste RTL, Elaborate / Step | Browser event queue | Seeing NBA, PicoSoC UART, die + waves |

Same RTL idea: **ports in, ports out**. Different *how time moves*.

## 1.2 Difficulty (levels 1–10)

| Band | Levels | You should be able to |
|---|---|---|
| Easy | 1–3 | Draw the truth table or the flop timing |
| Medium | 4–6 | Draw the FSM or FIFO pointers |
| Hard | 7–8 | Trace one instruction or one bus cycle |
| Expert | 9–10 | Explain a PE wavefront or an ASIC constraint |

Each level folder:

```
levels/L0N/
  README.md     # notes, I/O laws, which tool
  CATALOG.md    # 100 one-line I/O summaries
  rtl/exXXX.v   # the module (+ optional `ifdef SIM testbench)
```

## 1.3 Suggested path (one evening each)

1. Read [Icarus](tools/icarus.md), run L01 `ex001`.
2. Read [Verilator](tools/verilator.md), lint the same file.
3. Paste a L01 mux into [Wafer](tools/wafer.md) (GPIO/ALU lab).
4. L03 counter in all three.
5. L06 UART — compare Wafer’s shifter vs Icarus VCD.
6. L07 tiny CPU — Icarus first, Verilator for longer programs.
7. L09 2×2 MAC — this is TPU thinking, not a Google TPU.

## 1.4 How to study one example

1. Read `I:` / `O:` / `REL:` in the header.
2. Predict `O` for two input vectors on paper.
3. Simulate (Icarus or Wafer).
4. If sequential, sketch `clk` and mark the posedge where `O` changes.

If your prediction mismatches, the bug is almost always: **blocking vs NBA**, **forgot reset**, or **combo loop**.
