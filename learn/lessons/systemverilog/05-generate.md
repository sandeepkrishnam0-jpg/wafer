# SystemVerilog 5 — A loop that builds hardware

`generate` copies blocks before time starts. A loop of 8 builds eight adders that all exist at once. A `for` loop inside `initial` only runs in simulation and usually vanishes in synthesis. Mixing those two is how beginners explode a netlist.

You do not need `generate` for an 8-bit AND. `assign y = a & b` already does every bit. L01 already has that. Do not wrap it.

This editor rejects `generate`. That is fine. Know the word so a company file does not scare you, and know that elaboration, not the clock, is when the copies appear. Timing signoff sees the copies as real gates.
