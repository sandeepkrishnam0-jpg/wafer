// L01-ex050  7-segment decoder (0-9)
// I: bcd[3:0]
// O: seg[6:0]
// REL: abcdefg active-high for digit
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Decoder is a shifted one-hot; mutually exclusive outputs.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: If `a` is X, `y` is X (not 'all zero'). Enable=0 must force all 0.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex050 (input [3:0] bcd, output [6:0] seg);
  assign seg =
    (bcd==4'd0) ? 7'b1111110 :
    (bcd==4'd1) ? 7'b0110000 :
    (bcd==4'd2) ? 7'b1101101 :
    (bcd==4'd3) ? 7'b1111001 :
    (bcd==4'd4) ? 7'b0110011 :
    (bcd==4'd5) ? 7'b1011011 :
    (bcd==4'd6) ? 7'b1011111 :
    (bcd==4'd7) ? 7'b1110000 :
    (bcd==4'd8) ? 7'b1111111 :
    (bcd==4'd9) ? 7'b1111011 : 7'b0000000;
endmodule

`ifdef SIM
module tb;
  reg [3:0] bcd;
  wire [6:0] seg;
  l01_ex050 dut(.bcd(bcd),.seg(seg));
  initial begin
    bcd=4'd1; #1; if(seg!==7'b0110000) $fatal;

    $display("L-PASS l01_ex050");
    $finish;
  end
endmodule
`endif
