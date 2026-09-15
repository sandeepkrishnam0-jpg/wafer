module dut (input clk, input rst, input valid, input [7:0] data, output reg [7:0] crc);
  function [7:0] nxt; input [7:0] c,d; integer k;
    begin nxt=c^d; for(k=0;k<8;k=k+1) nxt=nxt[7]?((nxt<<1)^8'h07):(nxt<<1); end
  endfunction
  always @(posedge clk) if (rst) crc<=0; else if (valid) crc<=nxt(crc,data);
endmodule
