module dut (input clk, input rst, input r0, input r1, output g0, output g1);
  reg last;
  assign g0 = r0 && (!r1 || last==1'b1);
  assign g1 = r1 && (!r0 || last==1'b0);
  always @(posedge clk) if (rst) last<=0; else if (g0) last<=0; else if (g1) last<=1;
endmodule
