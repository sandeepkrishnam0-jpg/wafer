// Company spelling of a reset flop. NOT for the Wafer editor.
// Run with Verilator or Icarus. The same idea you can Step here is dff_en.v and blink.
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
