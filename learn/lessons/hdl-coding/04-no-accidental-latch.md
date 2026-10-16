# HDL coding 4 — No accidental latch

## Where

`always @(*)` and `case`.

## Why

A latch is level-sensitive memory. It is a real cell when you meant one. It is a bug when you only forgot `default`.

## The math

For a combo block, every output has a value for every input combination. If the function is partial, the circuit remembers the last value. That memory has no clock, so static timing treats it as a messy path.

## Fix

Assign the default first, then override:

```verilog
always @(*) begin
  y = 8'h00;
  case (op)
    3'd0: y = a + b;
    3'd1: y = a - b;
    default: y = a;
  endcase
end
```

## Try this

The ALU already has a `default`. Open it and find that arm. Do not delete it.

The Lint stage of the flow bar warns on `case` without `default`. That warning is a sketch, not Yosys, but the rule is the real one.
