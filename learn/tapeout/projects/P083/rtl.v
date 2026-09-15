module dut (input clk, input rst, input halt_req, output reg halted);
  always @(posedge clk) if (rst) halted<=0; else if (halt_req) halted<=1;
endmodule
