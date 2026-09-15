// L01-ex069  2-bit unsigned adder (ripple)
// I: a,b [1:0]
// O: s[1:0], cout
// REL: s+cout = a+b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Sum/carry split the + operator so you can cascade (ripple).
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Dropping `cout` hides overflow. `{cout,sum}=a+b+cin` is 2 bits from three 1-bit adds.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex069 (input [1:0] a, input [1:0] b, output [1:0] s, output cout);
  assign {cout, s} = a + b;
endmodule

`ifdef SIM
module tb;
  reg [1:0] a,b;
  wire [1:0] s; wire cout;
  l01_ex069 dut(.a(a),.b(b),.s(s),.cout(cout));
  initial begin
    a=2'd3; b=2'd1; #1; if({cout,s}!==3'd4) $fatal;

    $display("L-PASS l01_ex069");
    $finish;
  end
endmodule
`endif
