# Coding 3 — Decide, then store

When a block grows, give the two jobs two processes.

```verilog
reg [3:0] state, state_n;
always @(*) begin
  state_n = state;
  if (go) state_n = state + 4'd1;
end
always @(posedge clk) begin
  if (rst) state <= 4'd0;
  else state <= state_n;
end
```

`state_n` is this cycle’s decision. `state` is what the last edge stored.

[examples/moore_go.v](../examples/moore_go.v) keeps the decision inside the clocked block on purpose, so the first machine stays short. UART and PicoSoC are also written that way. Leave them. Split your own code when you cannot see which line is the flop.
