// L01-ex070  Broadcast AND (mask)
// I: data[7:0], mask[7:0]
// O: y
// REL: y = data & mask (bit filter)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex070 (input [7:0] data, input [7:0] mask, output [7:0] y);
  assign y = data & mask;
endmodule

`ifdef SIM
module tb;
  reg [7:0] data,mask;
  wire [7:0] y;
  l01_ex070 dut(.data(data),.mask(mask),.y(y));
  initial begin
    data=8'hFF; mask=8'h0F; #1; if(y!==8'h0F) $fatal;

    $display("L-PASS l01_ex070");
    $finish;
  end
endmodule
`endif
