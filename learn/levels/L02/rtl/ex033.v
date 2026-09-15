// L02-ex033  Leading-zero count 8
// I: a[7:0]
// O: n[3:0]
// REL: n = how many MSBs are 0
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex033 (input [7:0] a, output [3:0] n);
  assign n = a[7]?4'd0:a[6]?4'd1:a[5]?4'd2:a[4]?4'd3:
             a[3]?4'd4:a[2]?4'd5:a[1]?4'd6:a[0]?4'd7:4'd8;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [3:0] n;
  l02_ex033 dut(.a(a),.n(n));
  initial begin
    a=8'h10; #1; if(n!==4'd3) $fatal;

    $display("L-PASS l02_ex033");
    $finish;
  end
endmodule
`endif
