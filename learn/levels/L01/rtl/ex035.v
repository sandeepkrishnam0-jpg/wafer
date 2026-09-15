// L01-ex035  Half adder
// I: a,b
// O: sum, carry
// REL: sum=a^b, carry=a&b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Sum/carry split the + operator so you can cascade (ripple).
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Dropping `cout` hides overflow. `{cout,sum}=a+b+cin` is 2 bits from three 1-bit adds.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex035 (input a, input b, output sum, output carry);
  assign sum = a ^ b;
  assign carry = a & b;
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire sum,carry;
  l01_ex035 dut(.a(a),.b(b),.sum(sum),.carry(carry));
  initial begin
    a=1;b=1; #1; if(sum!==0||carry!==1) $fatal;

    $display("L-PASS l01_ex035");
    $finish;
  end
endmodule
`endif
