// C13-002  CRC-style running xor
// I: clk, rst, din
// O: crc
// REL: crc <= 0 if rst else crc ^ din
module cmos_c13_002 (input clk, input rst, input din, output reg crc);
  always @(posedge clk) begin
    if (rst) crc <= 1'b0;
    else crc <= crc ^ din;
  end
endmodule
