// L02-ex001  4-bit adder
// I: a,b 4
// O: sum, cout
// REL:  {cout,sum} = a+b 
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex001 (input [3:0] a, input [3:0] b, output [3:0] sum, output cout);
  assign {cout,sum} = a + b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] sum; wire cout;
  l02_ex001 dut(.a(a),.b(b),.sum(sum),.cout(cout));
  initial begin
    a=4'd3; b=4'd4; #1; if(sum!==4'd7) $fatal;

    $display("L-PASS l02_ex001");
    $finish;
  end
endmodule
`endif
