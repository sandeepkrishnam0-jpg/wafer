// Lesson sheet — two-state Moore machine. UART is the bigger FSM. Leave uart_tx alone.
// I: clk, rst, go   O: busy   REL: busy is 1 only in BUSY, updated on posedge.
module moore_go (
  input clk,
  input rst,
  input go,
  output busy
);
  localparam IDLE = 1'b0;
  localparam BUSY = 1'b1;
  reg state;
  assign busy = (state == BUSY);
  always @(posedge clk) begin
    if (rst) state <= IDLE;
    else if (state == IDLE) state <= go ? BUSY : IDLE;
    else state <= IDLE;
  end
endmodule
