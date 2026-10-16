# Verilog 2 — Modules and ports

## Where

A module is one box on the chip. Ports are the pins on that box.

## Why

Hierarchy is how a UART, an ALU, and a register file stay separate. The parent module wires the pins. It does not reach inside.

## The math

Each port has a direction and a width. `input [7:0] a` is 8 bits, values 0 to 255. An undriven `wire` sits at 0 in this lab after settle; an unread `reg` starts as X until reset.

## Example

```verilog
module and2 (
  input a,
  input b,
  output y
);
  assign y = a & b;
endmodule
```

`a` and `b` are inputs. `y` is the only output. `y` is 1 only when both inputs are 1.

## Try this

[examples/and2.v](../examples/and2.v) is that box. The ALU lab is the same idea with more operations. Do not edit the ALU to learn ports.

## Wafer

ANSI ports (`input` in the header) are accepted. `inout` exists but is not a real tri-state pad model.
