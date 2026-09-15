module dut (input clk, input rst, input tms, output [1:0] state, output tdo);
  reg [1:0] st; reg [3:0] dr;
  assign state=st; assign tdo=dr[0];
  always @(posedge clk) begin
    if (rst) begin st<=2'd0; dr<=4'hA; end
    else case (st)
      2'd0: st <= tms ? 2'd0 : 2'd1;
      2'd1: st <= tms ? 2'd2 : 2'd1;
      2'd2: begin dr<={1'b1, dr[3:1]}; st<= tms ? 2'd3 : 2'd2; end
      default: st <= tms ? 2'd0 : 2'd1;
    endcase
  end
endmodule
