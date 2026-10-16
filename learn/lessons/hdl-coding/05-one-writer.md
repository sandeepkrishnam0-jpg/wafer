# HDL coding 5 — One writer per signal

## Where

Who drives the net.

## Why

Two `assign` statements on `y`, or an `assign` plus an `always` that also writes `y`, fight. In real silicon that is a short. In simulation it is X or a last-write accident.

One clocked process may write `q` with `<=`. Do not also `assign q = ...`.

## The math

A net has one equation. A flop has one next-state equation. Mux the inputs in front of that single assignment. Do not mux by writing the reg in two always blocks.

## Try this

In PicoSoC, `pc` is written in one clocked `always`. The jump and the `+ 1` are branches of one decision, which is the earlier NBA lesson. Do not add a second `always` that also sets `pc`.
