# Verilog 6 — Every path has to say what y is

`if` and `case` are muxes when every output is assigned on every path. Forget a path inside `always @(*)` and the circuit remembers the old value. That is a latch. A latch is not a clocked notebook. Timing signoff hates a latch you did not mean.

`op` in the ALU is 3 bits, so there are 8 opcodes. `default` covers the ones you did not name. It is already in the file. Do not delete it.

Try the numbers in the ALU lab: `a=3`, `b=1`, `op=0` gives `y=4`. `op=2` is AND.

`casex` treats X as don’t-care. That is optimistic and it hides bugs. Prefer `case` and `default`.

The Lint stage in the app warns when a case has no default. That warning is a teaching sketch. Yosys and Verilator are the tools a team trusts before synthesis.
