# Coding 5 — One equation per wire

Two `assign`s on `y`, or an `assign` plus an `always` that also writes `y`, fight. In silicon that is a short. In simulation it is X or a last-write accident.

One clocked process may write `q`. Do not also `assign q`. Mux in front of the single assignment.

In PicoSoC, `pc` is written in one clocked always. The jump and the increment are branches of one decision. Do not add a second always that also sets `pc`.

Multiple drivers sometimes pass a tiny test and then fail layout-versus-schematic, because the drawn transistors do not match the fight you simulated.
