// L01-ex059  One-hot check
// I: a[7:0]
// O: ok
// REL: ok=1 iff exactly one bit is 1
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex059 (input [7:0] a, output ok);
  assign ok = (a != 8'd0) && ((a & (a - 8'd1)) == 8'd0);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire ok;
  l01_ex059 dut(.a(a),.ok(ok));
  initial begin
    a=8'h10; #1; if(ok!==1) $fatal;
    a=8'h11; #1; if(ok!==0) $fatal;

    $display("L-PASS l01_ex059");
    $finish;
  end
endmodule
`endif
