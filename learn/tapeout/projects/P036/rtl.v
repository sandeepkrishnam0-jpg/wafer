module dut (input clk, input rst, input valid, input [7:0] data, output reg [7:0] crc);
  integer k;
  always @(posedge clk) begin
    if (rst) crc <= 8'd0;
    else if (valid) begin
      crc = crc ^ data;
      for (k = 0; k < 8; k = k + 1)
        crc = crc[7] ? ((crc << 1) ^ 8'h07) : (crc << 1);
    end
  end
endmodule
