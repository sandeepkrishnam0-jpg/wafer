module dut (input clk, input rst, input rx, output reg [7:0] data, output reg stb);
  reg [3:0] bitn; reg [7:0] sh; reg busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; bitn<=0; sh<=0; data<=0; stb<=0; end
    else begin
      stb <= 1'b0;
      if (!busy) begin
        if (rx==1'b0) begin busy<=1; bitn<=0; end
      end else begin
        if (bitn<4'd8) begin sh <= {rx, sh[7:1]}; bitn<=bitn+1'b1; end
        else begin
          busy<=0;
          if (rx==1'b1) begin data<=sh; stb<=1; end
        end
      end
    end
  end
endmodule
