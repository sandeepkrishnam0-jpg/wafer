// L01-ex048  Enable AND
// I: en, d
// O: y
// REL: y = en ? d : 0  (clock-gate cousin in combo)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex048 (input en, input d, output y);
  assign y = en & d;
endmodule

`ifdef SIM
module tb;
  reg en,d;
  wire y;
  l01_ex048 dut(.en(en),.d(d),.y(y));
  initial begin
    en=1; d=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex048");
    $finish;
  end
endmodule
`endif
