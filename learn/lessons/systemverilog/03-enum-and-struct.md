# SystemVerilog 3 — enum and struct

## Where

Names for states and bundles of fields.

## Why

`parameter S0 = 2'd0` works in Verilog and in Wafer. An `enum` makes the tool reject a state you did not list. A `struct` groups `valid` and `data` so you do not pass two unrelated buses that drift apart.

## Example (not Wafer)

```systemverilog
typedef enum logic [1:0] {IDLE, BUSY, DONE} state_t;
typedef struct packed {
  logic       valid;
  logic [7:0] data;
} pkt_t;
```

`state_t` is 2 bits. `IDLE` is 0 unless you set values. A packed struct is still just bits on a wire: 1 + 8 = 9 bits, `valid` in the high bit if you listed it first.

## Verilog you can paste

Use parameters:

```verilog
localparam IDLE = 2'd0, BUSY = 2'd1, DONE = 2'd2;
```

[examples/moore_go.v](../examples/moore_go.v) does that. The UART lab uses a bit index instead of names. Leave the UART file alone.
