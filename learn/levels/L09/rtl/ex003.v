// L09-ex003  ReLU INT16
// I: x[15:0] signed
// O: y
// REL: y = x<0 ? 0 : x  — TPU activation
// RUN: icarus, verilator
// WAFER: no
// WHY: TPU PE registers a weight and MACs on later cycles; ASIC hygiene (2FF, reset sync, ICG) is about time, not Boolean function.
// CLK: Combo. No clock.
// FAIL: Unsigned compare `x<0` is always false. Need `signed`.
// DEBUG: Icarus/Verilator (`WAFER: no` for signed). After load+1 compute, psum must equal a*w. Dump load_w,wreg,a,psum. Not for Wafer (SV/signed/async rst or no matching lab).
module l09_ex003 (input signed [15:0] x, output signed [15:0] y);
  assign y = (x < 0) ? 16'sd0 : x;
endmodule

`ifdef SIM
module tb;
  reg signed [15:0] x;
  wire signed [15:0] y;
  l09_ex003 dut(.x(x),.y(y));
  initial begin
    x=-16'sd3; #1; if(y!==0) $fatal; x=16'sd4; #1; if(y!==16'sd4) $fatal;

    $display("L-PASS l09_ex003");
    $finish;
  end
endmodule
`endif
