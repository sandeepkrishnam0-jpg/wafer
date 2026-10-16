# Verilog 3 — Numbers, wire, and reg

## Where

You are naming the nets inside the box.

## Why

`wire` is a connection. It does not remember. `reg` is a variable that a procedure (`always` or `initial`) assigns. A `reg` is not automatically a flip-flop. A flip-flop is a `reg` assigned with `<=` inside `always @(posedge clk)`.

## The math

| Literal | Meaning |
|---|---|
| `1'b0` | 1 bit, binary 0 |
| `4'b1010` | 4 bits, binary 1010 |
| `8'd255` | 8 bits, decimal 255 |
| `8'hA5` | 8 bits, hex A5 |

Width mismatch truncates or zero-extends. It does not error.

## Example

```verilog
wire [3:0] sum;
reg q;
assign sum = a + b;          // wire, combo
always @(posedge clk) q <= d; // reg that is a flop
```

## Try this

Blink’s `led` is a `reg` and a flop, because the assignment is `<=` on `posedge clk`. The ALU’s `y` is a `reg` and is not a flop, because it is assigned in `always @(*)`.

## Not in Wafer

`logic` is SystemVerilog. Use `wire` and `reg` here.
