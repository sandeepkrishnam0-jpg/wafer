# Verilog 5 — always, blocking, and nonblocking

## Where

`always` is a process that wakes on a sensitivity list.

## Why

Two kinds of write:

- `=` blocking: the new value is visible to the next line in this same process, immediately.
- `<=` nonblocking: every right-hand side is sampled first. The left-hand sides update after the process pauses. Last write to a name wins.

Clocked state must use `<=`. Combo `always @(*)` usually uses `=`.

## The math

On one rising edge, every flop sees the old values. That is why a shift register written with `<=` moves one stage per clock. Written with `=`, the new bit falls through every stage in one edge.

## Bad and good

```verilog
// bad: the +1 always wins
if (load) pc <= tgt;
pc <= pc + 1;

// good
if (load) pc <= tgt;
else pc <= pc + 1;
```

## Try this

Step the blink lab. `led` changes only after the edge, not in the middle of the block. PicoSoC uses the same rule for `pc`.

## Wafer

The queue matches that shape: combo settles, posedge runs, NBA updates, combo settles again.
