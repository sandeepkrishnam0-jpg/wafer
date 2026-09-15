// L02-ex028  4-bit ripple carry (explicit FA chain)
// I: a,b,cin
// O: s,cout
// REL: s_i = a_i xor b_i xor c_i; carry ripples LSB→MSB
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex028 (input [3:0] a, input [3:0] b, input cin, output [3:0] s, output cout);
  wire c1,c2,c3;
  assign {c1,s[0]} = a[0]+b[0]+cin;
  assign {c2,s[1]} = a[1]+b[1]+c1;
  assign {c3,s[2]} = a[2]+b[2]+c2;
  assign {cout,s[3]} = a[3]+b[3]+c3;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b; reg cin;
  wire [3:0] s; wire cout;
  l02_ex028 dut(.a(a),.b(b),.cin(cin),.s(s),.cout(cout));
  initial begin
    a=4'd7; b=4'd1; cin=0; #1; if(s!==4'd8) $fatal;

    $display("L-PASS l02_ex028");
    $finish;
  end
endmodule
`endif
