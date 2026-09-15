module dut (input [2:0] addr, output [15:0] data);
  assign data = (addr==0)?16'h7148:(addr==1)?16'hD100:(addr==2)?16'h7145:(addr==3)?16'hD100:16'h0000;
endmodule
