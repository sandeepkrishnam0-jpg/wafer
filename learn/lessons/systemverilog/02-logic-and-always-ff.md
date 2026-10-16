# SystemVerilog 2 — logic, always_comb, always_ff

## Where

These three words split what Verilog overloads onto `reg` and `always`.

## Why

- `logic` can be a net or a variable. One type, fewer `wire`/`reg` mistakes.
- `always_comb` is combinational. The sensitivity list is automatic. You still must assign every output on every path.
- `always_ff @(posedge clk)` is sequential. Tools warn if you infer a latch here.

## The math

Same as Verilog. `q` after the clock is `d` if `en` is 1, else the old `q`. Reset forces 0.

## Example (Verilator / Icarus, not Wafer)

```systemverilog
module dff_sv (
  input  logic clk,
  input  logic rst,
  input  logic d,
  output logic q
);
  always_ff @(posedge clk) begin
    if (rst) q <= 1'b0;
    else     q <= d;
  end
endmodule
```

## Same circuit in this app

[examples/dff_en.v](../examples/dff_en.v) is the Verilog Wafer can run. The blink lab is the counter form. Neither file was rewritten to SV.
