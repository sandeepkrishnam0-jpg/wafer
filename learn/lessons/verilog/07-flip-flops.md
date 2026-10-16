# Verilog 7 — Flip-flops and reset

## Where

You are at the clock. This is the notebook that stores a bit.

## Why

Without a reset, the notebook starts as X. X is not 0. A counter of X stays useless until something writes a known number.

## The math

On each rising edge, if reset is 1, `q` becomes 0. Else `q` becomes `q + 1`. The value you read during the edge is still the old one. The new one shows up after the nonblocking update.

After `n` clocks with reset released, an 8-bit counter holds `n mod 256`.

## Try this

The blink lab is exactly this counter. Reset, then Step. `led` walks 00, 01, 02… The source stays as it is.

A blank copy with a different name is [examples/dff_en.v](../examples/dff_en.v) (a flip-flop with enable, not the blink counter).

## Wafer

Press Reset. It holds reset across a rising edge, then lets go. You do not write `always #10 clk = ~clk`.
