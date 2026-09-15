// L10-ex005  SoC stub: CPU acc + UART MMIO + GPIO
// I: clk,rst
// O: gpio, uart_char, uart_stb
// REL: 3-instr ROM prints 'A' then sets gpio — miniature PicoSoC
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: Parameterized / CPU-adjacent tiles: still flops + combo, but WIDTH and microarch state (tags, busy bits) add new failure modes.
// CLK: Posedge for state (cache valid, scoreboard, SoC ROM stepper). Combo for hit/ALU y.
// FAIL: uart_stb is 1 cycle; miss it if you only sample at the end. pc stuck in default HALT if rst skipped.
// DEBUG: `verilator --lint-only -Wall`. SoC stub: 5 clocks → gpio=0xA5, uart_char=0x41 on stb.
module l10_ex005 (input clk, input rst, output reg [7:0] gpio, output reg [7:0] uart_char, output reg uart_stb);
  reg [1:0] pc;
  reg [7:0] acc;
  always @(posedge clk) begin
    if (rst) begin pc<=0; acc<=0; gpio<=0; uart_char<=0; uart_stb<=0; end
    else begin
      uart_stb <= 0;
      case (pc)
        2'd0: begin acc <= 8'h41; pc <= 2'd1; end          // LDI 'A'
        2'd1: begin uart_char <= acc; uart_stb <= 1; pc <= 2'd2; end
        2'd2: begin gpio <= 8'hA5; pc <= 2'd3; end
        default: pc <= pc;
      endcase
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [7:0] gpio,uart_char; wire uart_stb;
  l10_ex005 dut(.clk(clk),.rst(rst),.gpio(gpio),.uart_char(uart_char),.uart_stb(uart_stb));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    repeat (5) @(posedge clk);
    @(negedge clk); if(gpio!==8'hA5) $fatal;

    $display("L-PASS l10_ex005");
    $finish;
  end
endmodule
`endif
