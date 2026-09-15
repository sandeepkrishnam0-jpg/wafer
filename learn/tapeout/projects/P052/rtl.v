module dut (input clk, input rst, output reg [7:0] gpio, output reg [7:0] uart_char, output reg uart_stb);
  reg [1:0] pc;
  always @(posedge clk) begin
    if (rst) begin pc<=0; gpio<=0; uart_char<=0; uart_stb<=0; end
    else begin
      uart_stb<=0;
      case(pc)
        2'd0: begin uart_char<=8'h41; pc<=2'd1; end
        2'd1: begin uart_stb<=1; pc<=2'd2; end
        2'd2: begin gpio<=8'hA5; pc<=2'd3; end
        default: pc<=pc;
      endcase
    end
  end
endmodule
