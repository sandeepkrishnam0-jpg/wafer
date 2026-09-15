// L01-ex036  Full adder
// I: a,b,cin
// O: sum, cout
// REL: 2-bit sum of three 1-bit numbers
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex036 (input a, input b, input cin, output sum, output cout);
  assign {cout, sum} = a + b + cin;
endmodule

`ifdef SIM
module tb;
  reg a,b,cin;
  wire sum,cout;
  l01_ex036 dut(.a(a),.b(b),.cin(cin),.sum(sum),.cout(cout));
  initial begin
    a=1;b=1;cin=1; #1; if(sum!==1||cout!==1) $fatal;

    $display("L-PASS l01_ex036");
    $finish;
  end
endmodule
`endif
