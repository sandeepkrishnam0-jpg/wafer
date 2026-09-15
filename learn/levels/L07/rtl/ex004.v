// L07-ex004  Tiny 3-instruction CPU (LDI/ADD/OUT)
// I: clk,rst
// O: gpio, pc
// REL: ROM: LDI r0,5; ADD r0,r0,r0; OUT — gpio becomes 10
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: CPU = PC flop + combo decode of IR + RF/ALU/mem. One instr / posedge in these toys.
// CLK: Fetch IR from imem[pc] (combo). Execute on posedge. PC NBA at end of that cycle. Reset PC=0, keep ROM.
// FAIL: Double-write PC (jump then +1). Wrong bitfields. HALT still incrementing. X PC. Decode using NEW pc same cycle (skipped instr).
// DEBUG: Probe pc, ir, op, gpio, uart_stb. Wafer PicoSoC: HELLO then pc loops at 15.
module l07_ex004 (input clk, input rst, output reg [7:0] gpio, output [1:0] pc);
  reg [1:0] pc_r;
  reg [7:0] r0;
  assign pc = pc_r;
  wire [3:0] op;
  wire [7:0] imm;
  // packed: {op[3:0], imm[7:0]} in 12 bits stored as 16
  reg [15:0] rom [0:3];
  initial begin
    rom[0]=16'h7005; // LDI 5
    rom[1]=16'h0000; // ADD r0,r0,r0  (op0)
    rom[2]=16'hC000; // OUT
    rom[3]=16'hF000; // HALT
  end
  assign op  = rom[pc_r][15:12];
  assign imm = rom[pc_r][7:0];
  always @(posedge clk) begin
    if (rst) begin pc_r<=0; r0<=0; gpio<=0; end
    else begin
      case (op)
        4'h7: begin r0 <= imm; pc_r <= pc_r + 1'b1; end
        4'h0: begin r0 <= r0 + r0; pc_r <= pc_r + 1'b1; end
        4'hC: begin gpio <= r0; pc_r <= pc_r + 1'b1; end
        default: pc_r <= pc_r;
      endcase
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [7:0] gpio; wire [1:0] pc;
  l07_ex004 dut(.clk(clk),.rst(rst),.gpio(gpio),.pc(pc));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    repeat (6) @(posedge clk);
    @(negedge clk); if(gpio!==8'd10) $fatal;

    $display("L-PASS l07_ex004");
    $finish;
  end
endmodule
`endif
