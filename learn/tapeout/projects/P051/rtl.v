module dut (input clk, input rst, output reg [7:0] gpio, output [1:0] pc);
  reg [1:0] pc_r; reg [7:0] r0; assign pc=pc_r;
  reg [15:0] rom [0:3];
  initial begin rom[0]=16'h7005; rom[1]=16'h0000; rom[2]=16'hC000; rom[3]=16'hF000; end
  wire [3:0] op=rom[pc_r][15:12]; wire [7:0] imm=rom[pc_r][7:0];
  always @(posedge clk) begin
    if (rst) begin pc_r<=0; r0<=0; gpio<=0; end
    else case(op)
      4'h7: begin r0<=imm; pc_r<=pc_r+1'b1; end
      4'h0: begin r0<=r0+r0; pc_r<=pc_r+1'b1; end
      4'hC: begin gpio<=r0; pc_r<=pc_r+1'b1; end
      default: pc_r<=pc_r;
    endcase
  end
endmodule
