module dut (input clk, input rst, output hb, output alive_par);
  reg [7:0] c;
  assign hb=c[0]; assign alive_par=^c;
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule
