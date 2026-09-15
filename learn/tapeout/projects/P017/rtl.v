module dut (input clk, input rst, input load, input [7:0] p, output s);
  reg [7:0] q;
  assign s = q[0];
  always @(posedge clk) begin
    if (rst) q<=0;
    else if (load) q<=p;
    else q<={1'b0,q[7:1]};
  end
endmodule
