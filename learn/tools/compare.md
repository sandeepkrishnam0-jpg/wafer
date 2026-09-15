# 5. Compare Icarus, Verilator, Wafer

```
                 event-driven                 cycle-accurate
  Wafer  ───────►  Icarus  ───────►  Verilator  ───────►  silicon
  (lab)            (TB + VCD)         (lint+speed)         FPGA/ASIC
```

| Question | Icarus | Verilator | Wafer |
|---|---|---|---|
| Is my combo truth table right? | Yes | Yes (`--lint-only` too) | Yes (ALU lab) |
| Does NBA vs `=` race? | Yes (X/Z, deltas) | Synthesis semantics | Yes (Step) |
| `#10` delayed TB? | Yes | Only with `--timing` | No |
| 10⁷ cycles of a CPU? | Painful | Yes | No (64-cycle Run) |
| SystemVerilog assertions | Limited | Yes `--assert` | No |
| See a die / UART `HELLO` | GTKWave | FST + your GUI | Built-in |
| Matches IEEE 1364 queue | Closest CLI | Not the goal | Closest GUI |

## Pick one

- Homework mux / FSM / UART bit-bang → **Icarus + GTKWave**, or **Wafer** if it fits the subset.
- Tape-out RTL, RISC-V core, TPU array CI → **Verilator**.
- Explaining posedge to a human → **Wafer**.
