# Verilog 2 — The box and its pins

A module is a box. Ports are the pins. I want you to say them before you write anything inside.

```verilog
module and2 (
  input a,
  input b,
  output y
);
  assign y = a & b;
endmodule
```

`a` and `b` are driven by someone else. `y` is the only pin this box drives. The parent module wires the pins. It does not reach inside.

The ALU lab already has this shape: `op`, `a`, and `b` in, `y` and `z` out. Leave that source alone and just read the header.

A width mistake here becomes a real bug at signoff. An 8-bit pin that synthesis silently treats as 4 bits wraps on the chip even though your short test looked fine. Write the width in the port, not in your memory.
