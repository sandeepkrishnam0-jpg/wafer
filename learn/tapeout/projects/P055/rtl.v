module dut (input clk, input rst, input we, input [7:0] addr, input [7:0] wdata, output hit, output [7:0] rdata);
  reg [3:0] valid; reg [5:0] tag [0:3]; reg [7:0] data [0:3];
  wire [1:0] idx=addr[1:0]; wire [5:0] tg=addr[7:2];
  assign hit=valid[idx] && (tag[idx]==tg); assign rdata=data[idx];
  always @(posedge clk) begin
    if (rst) valid<=0;
    else if (we) begin valid[idx]<=1; tag[idx]<=tg; data[idx]<=wdata; end
  end
endmodule
