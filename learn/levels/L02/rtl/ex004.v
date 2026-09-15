// L02-ex004  8-bit adder
// I: a,b 8
// O: sum, cout
// REL:  {cout,sum} = a+b 
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex004 (input [7:0] a, input [7:0] b, output [7:0] sum, output cout);
  assign {cout,sum} = a + b;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] sum; wire cout;
  l02_ex004 dut(.a(a),.b(b),.sum(sum),.cout(cout));
  initial begin
    a=8'd3; b=8'd4; #1; if(sum!==8'd7) $fatal;

    $display("L-PASS l02_ex004");
    $finish;
  end
endmodule
`endif
