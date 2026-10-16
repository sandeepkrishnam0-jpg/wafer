# SystemVerilog 6 — Assertions

## Where

An assertion is a sentence the simulator checks: “this must be true.”

## Why

A testbench that only prints waves can miss a one-cycle bug. `assert property` fails the run when the sentence breaks.

## Example (Verilator, not Wafer)

```systemverilog
// one-hot grant: at most one bit of g[3:0] is 1
assert property (@(posedge clk) $onehot0(g));
```

`$onehot0` allows all zeros. `$onehot` does not. The clock in the property is the sampling edge.

## Immediate check

```systemverilog
always_ff @(posedge clk) begin
  if (!rst) assert (count <= 8'h0F);
end
```

## Try this

Wafer has no assertions. The Learn judge is the check: Submit compares your module to a hidden golden. That is a different mechanism with the same goal. Do not paste `assert property` into the editor.
