// L02-ex003  4-bit incrementer
// I: a 4
// O: y
// REL: y=a+1 wrap
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex003 (input [3:0] a, output [3:0] y);
  assign y = a + 1'b1;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a;
  wire [3:0] y;
  l02_ex003 dut(.a(a),.y(y));
  initial begin
    a=4'd1; #1; if(y!==4'd2) $fatal;

    $display("L-PASS l02_ex003");
    $finish;
  end
endmodule
`endif
