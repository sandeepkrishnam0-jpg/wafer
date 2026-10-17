# SystemVerilog 3 — Names for states, bundles for buses

Not for this editor.

```systemverilog
typedef enum logic [1:0] {IDLE, BUSY, DONE} state_t;
typedef struct packed {
  logic       valid;
  logic [7:0] data;
} pkt_t;
```

`state_t` is two bits. The compiler rejects a state you did not list. A packed struct is still bits: valid on top, then 8 data bits, 9 bits total.

In Verilog you can paste, use parameters. [examples/moore_go.v](../examples/moore_go.v) names IDLE and BUSY that way. The UART uses a bit index instead of an enum. Leave the UART file alone.

The names disappear in the netlist. The bit widths must not. A struct that silently changes width is a bus that no longer plugs into the slave, and LVS or a system test will catch what a pretty waveform missed.
