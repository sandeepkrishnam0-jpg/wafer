# SystemVerilog 2 — The same flop, company spelling

Open Learn → Path and type this. Wafer lowers `logic` and `always_ff` onto the Verilog queue and draws the wave. It is not a full SystemVerilog simulator.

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

`logic` ends the wire-versus-reg argument. `always_ff` says notebook. `always_comb` says cloud of gates, and it builds its own sensitivity list. You must still assign every output on every path or you grow a latch.

The file is [examples/sv_dff.sv](../examples/sv_dff.sv). The same contract in Verilog is [examples/dff_en.v](../examples/dff_en.v) and the blink counter. I did not change blink. A company repo still runs Verilator on the `.sv` file. Path is how you practice the spelling here.

`Verilator --lint-only` is how you ask “did always_ff stay a flop?” before synthesis. That question comes back at signoff as a timing path that should have been a clocked endpoint.
