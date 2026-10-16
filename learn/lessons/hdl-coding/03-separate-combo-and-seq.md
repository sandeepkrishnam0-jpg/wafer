# HDL coding 3 — Separate combo and sequential

## Where

Two processes, two jobs.

## Why

The clocked process only stores. The combo process only computes the next value and the outputs. Mixing a big `case` and the register update in one block is legal, and PicoSoC does it, but bugs hide there: a forgotten `<=` becomes a race.

## Pattern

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

`state_n` is this cycle’s decision. `state` is what was stored last edge.

## Try this

Read [examples/moore_go.v](../examples/moore_go.v), which keeps the decision and the register in one clocked block on purpose so the lesson stays short. When the block grows, split it. Do not refactor PicoSoC as an exercise in the lab file.
