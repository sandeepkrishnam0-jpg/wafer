# SystemVerilog 6 — A sentence the simulator must keep true

Not for this editor.

```systemverilog
assert property (@(posedge clk) $onehot0(g));
```

That says: on each rising clock, at most one bit of `g` is 1. Two grants means two masters think they own the bus. The run should fail.

`$onehot0` allows nobody. `$onehot` does not.

Learn Submit in this app is a different checker: it compares your module to a hidden golden. Use it. On a SoC team, also keep assertions in simulation until the same contracts are believed after layout. A GDS that was never checked against “only one grant” is how a bus hangs in silicon.
