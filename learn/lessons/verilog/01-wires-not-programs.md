# Verilog 1 — Wires, not a program

## Where

You are describing a circuit. A C function runs steps and returns one answer. Verilog names wires and says how they change when time moves.

## Why

If you write Verilog like a `for` loop that “computes y”, synthesis will try to build that loop as gates that all exist at once. Simulation will also run the loop as events. Those two readings only match when you meant hardware.

## The math

A bit is 0 or 1. N bits name the integers `0 … 2^N − 1`. Time is not a line number. Time is a list of events: a value changes, then other values that depend on it change, then the clock edge may store a bit.

## Inputs and outputs

Inputs are ports other blocks drive. Outputs are ports this block drives. There is no `return`.

## How

1. Write the module name and the ports.
2. Say which outputs follow inputs immediately (`assign`) and which wait for a clock (`always @(posedge clk)`).
3. Simulate. Do not think “the function finished.”

## Try this (unchanged lab)

The ALU lab is combinational: `y` follows `op`, `a`, and `b` in the same moment. The blink lab waits for the clock.

## Wafer

Paste RTL only. The lab clocks `clk` for you. Do not paste a C program or a `#10` testbench.
