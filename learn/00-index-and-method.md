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
  ANSWERS.md    # why the RTL, clock, failure analysis (all 100)
  CATALOG.md    # 100 one-line I/O summaries
  rtl/exXXX.v   # module + WHY/CLK/FAIL/DEBUG header + `ifdef SIM TB
```


## 1.3 Suggested path (one evening each)

1. Read [Icarus](tools/icarus.md), run L01 `ex001`.
2. Read [Verilator](tools/verilator.md), lint the same file.
3. Paste a L01 mux into [Wafer](tools/wafer.md) (GPIO/ALU lab).
4. L03 counter in all three.
5. L06 UART — compare Wafer’s shifter vs Icarus VCD.
6. L07 tiny CPU — Icarus first, Verilator for longer programs.
7. **Tape-out path:** [tapeout/06-from-examples.md](tapeout/06-from-examples.md) — assemble P100 (heartbeat) then OpenLane/TinyTapeout. 100 projects with Icarus/Verilator TBs live in `tapeout/projects/`.
8. **NPTEL physical-design lectures:** [nptel-iitkgp-vlsi-pd/README.md](nptel-iitkgp-vlsi-pd/README.md) — watch a week, read the notes, open the WAFER project listed at the bottom.
9. L09 2×2 MAC — this is TPU thinking, not a Google TPU.
10. **CMOS VLSI 4th-edition companion:** [cmos-vlsi-4e/README.md](cmos-vlsi-4e/README.md) — original notes on the Weste & Harris outline, then **Learn → CMOS 4e** in the app (`Cxx` problems, solutions in `cmos-vlsi-4e/rtl/`).

## 1.4 How to study one example

1. Read `I:` / `O:` / `REL:` in the header — that is the contract.
2. Read `WHY:` (why `assign` vs flop vs FSM) and `CLK:` (when `O` is legal).
3. Predict `O` for two input vectors on paper. For sequential, draw **one** posedge.
4. Simulate (Icarus or Wafer).
5. If it mismatches, read `FAIL:` and `DEBUG:` then the level `ANSWERS.md`. Usual bugs: **blocking vs NBA**, **forgot reset**, **combo loop**, **sampled on the wrong edge**.

Master key: [clock-and-failure.md](tools/clock-and-failure.md).
