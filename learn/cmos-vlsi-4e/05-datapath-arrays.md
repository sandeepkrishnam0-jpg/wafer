# Chapters 11–13 — Datapath, arrays, special blocks

## 11. Datapath

A datapath is regular arithmetic laid out in bitslices.

| Function | Circuit idea | Problem |
|---|---|---|
| Add | ripple, or prefix (Kogge–Stone, Brent–Kung) | [C11-001](rtl/C11-001.v), [C09-007](rtl/C09-007.v) |
| Compare | bitwise equality / magnitude | [C11-002](rtl/C11-002.v) unsigned only |
| Shift | wires or a barrel mux | [C11-003](rtl/C11-003.v) left by 1 |
| ALU | opcode selects the function | [C11-004](rtl/C11-004.v) |

**Multipliers** are arrays of full adders (or Booth + a tree). Wafer can check the product; it will not show the partial-product delay. A 16×16 array multiply is a floorplan problem as much as a Verilog problem.

**FAIL:** using `>` on a value you think is signed. Verilog `>` is unsigned unless the nets are `signed`. This track’s comparator is unsigned on purpose.

## 12. Arrays

| Array | RTL contract | Problem |
|---|---|---|
| ROM | combo table | [C12-001](rtl/C12-001.v) `dout = addr * 3` |
| SRAM | sync write, combo or sync read | [C12-002](rtl/C12-002.v) |
| Register file | one write port, one read port | [C12-003](rtl/C12-003.v) |

A real SRAM is bitlines, wordlines, and sense amps. The RTL is only the port contract. Write on the clock, read the current word.

**FAIL:** same-cycle read of the address you are writing. Non-blocking write updates after the edge; a combo read still sees the **old** word until then. The judge compares after the edge, so a write-then-read in later cycles is the fair test. Do not build a TB that samples mid-edge.

## 13. Special-purpose

- **MAC / PE:** `y <= y + a * b` when enabled. This is the inner loop of a systolic array. [C13-001](rtl/C13-001.v)
- **Serial checksum:** a running XOR is the baby form of a CRC. [C13-002](rtl/C13-002.v)
- **PLL / SRAM compiler / I/O pad:** not in this judge. They are foundry IP. Treat them as black boxes with a Liberty model.

**Power note:** a stationary weight in the PE is an algorithmic α reduction (chapter 5). You stop fetching the same byte from SRAM every cycle.
