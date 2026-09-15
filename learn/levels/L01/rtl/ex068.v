// L01-ex068  Full adder from two half adders
// I: a,b,cin
// O: sum,cout
// REL: HA+HA+OR — same table as full adder
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Sum/carry split the + operator so you can cascade (ripple).
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Dropping `cout` hides overflow. `{cout,sum}=a+b+cin` is 2 bits from three 1-bit adds.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex068 (input a, input b, input cin, output sum, output cout);
  wire s1, c1, c2;
  assign s1 = a ^ b;
  assign c1 = a & b;
  assign sum = s1 ^ cin;
  assign c2 = s1 & cin;
  assign cout = c1 | c2;
endmodule

`ifdef SIM
module tb;
  reg a,b,cin;
  wire sum,cout;
  l01_ex068 dut(.a(a),.b(b),.cin(cin),.sum(sum),.cout(cout));
  initial begin
    a=1;b=1;cin=0; #1; if(sum!==0||cout!==1) $fatal;

    $display("L-PASS l01_ex068");
    $finish;
  end
endmodule
`endif
