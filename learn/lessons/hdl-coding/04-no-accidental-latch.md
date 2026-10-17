# Coding 4 — If it is combo, every path writes y

Assign the default first:

```verilog
always @(*) begin
  y = 8'h00;
  case (op)
    3'd0: y = a + b;
    default: y = a;
  endcase
end
```

The ALU already has a default. Find it. Do not delete it.

A latch you meant, such as a clock gate from a library, is a cell. A latch you got from a hole in a case is a path static timing cannot check cleanly. That is a signoff delay, not a style nit. The Lint stage reminds you. Verilator or Yosys is the review that counts.
