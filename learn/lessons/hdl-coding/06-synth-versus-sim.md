# Coding 6 — What the chip keeps

| Stays as gates or flops | Dropped on the way to GDS |
|---|---|
| `assign`, clocked `always`, combo `always` | most `initial` blocks |
| parameters and modules | `#delay` |
| | `$display`, `$finish` |
| | the testbench clock |

PicoSoC’s `initial` fills the ROM so you can see HELLO. I am glad it runs here. I also need you to remember it will not be metal. A boot ROM on a real die is a memory you intended, not an initial block you forgot.

No new arithmetic in this lesson. The issue is time. `#5` inserts 5 time units in simulation. The chip has whatever delay the wires actually have. Signoff measures that. It does not read your `#5`.
