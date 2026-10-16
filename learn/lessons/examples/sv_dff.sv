// Lesson sheet — SystemVerilog. NOT for Wafer. Run with Verilator or Icarus.
// Same contract as a reset flop: q <= 0 on reset, else q <= d, on posedge clk.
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
