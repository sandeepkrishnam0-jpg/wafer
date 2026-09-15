module dut (input [7:0] d, output [2:0] id, output valid);
  assign valid = |d;
  assign id = d[7]?3'd7:d[6]?3'd6:d[5]?3'd5:d[4]?3'd4:d[3]?3'd3:d[2]?3'd2:d[1]?3'd1:3'd0;
endmodule
