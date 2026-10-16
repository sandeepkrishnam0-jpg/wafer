# HDL coding 6 — Simulation-only versus hardware

## Where

Some Verilog exists only in the simulator.

## Why

Synthesis throws it away. Then the chip and the waves disagree.

| Stays as gates or flops | Dropped by synthesis |
|---|---|
| `assign`, clocked `always`, combo `always` | `initial` (except some FPGA RAMs) |
| parameters, modules | `#delay` |
| | `$display`, `$finish` |
| | testbench clocks |

## The math

No new arithmetic. The issue is time. A `#5` in simulation inserts 5 time units. The chip has no such statement. The delay becomes whatever the wires actually take.

## Try this

PicoSoC’s `initial` fills the ROM so the lab can boot. A real synth tool drops `initial`. The flow bar’s Lint stage says so. Do not “fix” PicoSoC by deleting the boot ROM in the lab; you would only blank the lesson.

Wafer runs `initial` so you can see HELLO. Remember it will not be metal.
