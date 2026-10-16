# Verilog 6 — if and case

## Where

You are choosing which equation drives a wire.

## Why

`if` and `case` are muxes when every output is assigned on every path. If some path forgets an assignment inside `always @(*)`, synthesis keeps the old value. That is a latch, not a mux.

## The math

A `case` on a 3-bit `op` has 8 arms (0 through 7). Arms you do not write are still real opcodes. Give them `default`.

## Example

The ALU lab is this lesson. `op` picks add, subtract, AND, OR, XOR, NOT, or shift. `default` copies `a`. `z` is 1 when `y` is 0.

## Try this

Poke `op`, `a`, and `b` in the ALU lab. Do not rewrite the ALU. Watch `y` change with no clock.

## Wafer vs others

`casex` treats X and Z as don’t-care. That is optimistic. Prefer `case` and an explicit `default`.
