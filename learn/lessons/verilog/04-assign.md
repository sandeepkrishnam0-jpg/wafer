# Verilog 4 — The equation that updates now

`assign` means: whenever an input changes, recompute the output before time moves on.

```verilog
assign y = s ? d1 : d0;   // mux: s==1 copies d1, else d0
assign y = a & b;          // AND
```

[examples/mux2.v](../examples/mux2.v) is the mux. Paste it if you want a blank sheet. The ALU is the lab. Set `a` to 3, `b` to 1, `op` to 0. `y` becomes 4. Set both inputs to 0. `y` is 0 and `z` is 1. You do not press Step. There is no clock.

Never write `assign q = ~q`. That loop never goes quiet. A flip-flop is how you invert over time, not a delay.

Synthesis keeps this equation as gates. If the gates are too slow for the clock you promise later, static timing fails signoff. You pipeline or you slow the clock. You do not add a `#5` and hope. Delays are not gates.
