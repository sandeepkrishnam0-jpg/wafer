# Lab demos — plain-language notes

## picocore — PicoSoC

### Where this lives

This is a whole tiny computer on one screen: program counter, register file, data memory, UART, and GPIO.

### Why you are doing this

You are building “PicoSoC”.

The job, in one sentence: 8-bit core, ROM, RAM, UART, GPIO. Prints HELLO then blinks the pads.

Why this exists in a chip: 8-bit core, ROM, RAM, UART, GPIO. Prints HELLO then blinks the pads.

### The math

The law you must make true (engineers call it REL): 8-bit core, ROM, RAM, UART, GPIO. Prints HELLO then blinks the pads.

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
gpio_in — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

gpio_out — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
uart_char — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
uart_stb — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
pc_vis — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 5 bits, a whole number from 0 to 31.
ir_vis — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 16 bits, a whole number from 0 to 65535.
halt_vis — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name picocore. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 8-bit core, ROM, RAM, UART, GPIO. Prints HELLO then blinks the pads..

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module picocore, line by line:

reg [15:0] imem [0:31]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

reg [7:0]  rf    [0:15]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

reg [7:0]  dmem  [0:63]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

reg [4:0]  pc; — storage. A reg keeps its value until a later line writes it.

reg        halt; — storage. A reg keeps its value until a later line writes it.

wire [15:0] ir; — a wire name for a value that is computed, not stored.

wire [3:0]  op; — a wire name for a value that is computed, not stored.

wire [3:0]  rd; — a wire name for a value that is computed, not stored.

wire [3:0]  rs; — a wire name for a value that is computed, not stored.

wire [3:0]  rt; — a wire name for a value that is computed, not stored.

wire [7:0]  imm; — a wire name for a value that is computed, not stored.

assign ir = imem[pc]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign op = ir[15:12]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign rd = ir[11:8]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign rs = ir[7:4]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign rt = ir[3:0]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign imm = ir[7:0]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign pc_vis = pc. The left side is not a notebook. It is recomputed whenever the right side changes.

assign ir_vis = ir. The left side is not a notebook. It is recomputed whenever the right side changes.

assign halt_vis = halt. The left side is not a notebook. It is recomputed whenever the right side changes.

integer i; — a loop counter used at time 0 to clear memory. It is not a chip pin.

initial — this runs once at the start of simulation to fill memory with 0. A real chip does not run “initial”. Reset or a ROM case is what silicon actually uses.

for (i = 0; i < 16; i = i + 1) rf[i] = 8'd0; — a loop that walks every mailbox once.

for (i = 0; i < 64; i = i + 1) dmem[i] = 8'd0; — a loop that walks every mailbox once.

for (i = 0; i < 32; i = i + 1) imem[i] = 16'h0000; — a loop that walks every mailbox once.

imem[0] = 16'h7148. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[1] = 16'hD100. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[2] = 16'h7145. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[3] = 16'hD100. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[4] = 16'h714C. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[5] = 16'hD100. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[6] = 16'hD100. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[7] = 16'h714F. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[8] = 16'hD100. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[9] = 16'h710A. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[10] = 16'hD100. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[11] = 16'h72A5. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[12] = 16'hC200. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[13] = 16'h7300. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[14] = 16'h7101. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[15] = 16'h0331. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[16] = 16'hC300. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

imem[17] = 16'hB00F. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin — a question. Only the matching branch runs.

pc <= 5'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

halt <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

gpio_out <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

uart_char <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

uart_stb <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else if (halt) begin

uart_stb <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else begin

uart_stb <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

case (op) — pick one branch by the value in the parentheses. Like a menu.

4'h0: rf[rd] <= rf[rs] + rf[rt]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

4'h1: rf[rd] <= rf[rs] - rf[rt]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. − is subtraction.

4'h2: rf[rd] <= rf[rs] & rf[rt]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. & means AND: 1 only when both sides are 1.

4'h3: rf[rd] <= rf[rs] | rf[rt]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. | means OR: 1 when either side is 1.

4'h4: rf[rd] <= rf[rs] ^ rf[rt]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. ^ means XOR: 1 when the bits are different.

4'h5: rf[rd] <= rf[rs] << 1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. << shifts left (multiply by 2 per place).

4'h6: rf[rd] <= rf[rs] >> 1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. >> shifts right (divide by 2 per place).

4'h7: rf[rd] <= imm. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

4'h8: rf[rd] <= dmem[rf[rs]]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

4'h9: dmem[rf[rs]] <= rf[rd]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

4'hC: gpio_out <= rf[rd]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

4'hD: begin

uart_char <= rf[rd]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

uart_stb <= 1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

4'hE: rf[rd] <= gpio_in. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

4'hF: halt <= 1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

default: ; — the branch for a value you did not list, so an illegal state cannot get stuck.

if (op == 4'hB) pc <= imm[4:0]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (op == 4'hA && rf[rd] == 8'd0) pc <= imm[4:0]. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (op == 4'hF) pc <= pc. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else pc <= pc + 5'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
// PicoSoC — tiny 8-bit core + IMEM + DMEM + GPIO + UART.
// Memory map is Wishbone-flavoured: 0x00–0x3F RAM, MMIO via dedicated ops.
// ISA  (16-bit):  op[15:12] rd[11:8] rs[7:4] rt/imm[3:0]
//   0 ADD  1 SUB  2 AND  3 OR   4 XOR  5 SHL  6 SHR  7 LDI
//   8 LD   9 ST   A JZ   B JMP  C OUT  D UART E IN   F HALT
// Boot ROM prints HELLO, writes 0xA5 to GPIO, then increments the pads.
module picocore (
  input clk,
  input rst,
  input [7:0] gpio_in,
  output reg [7:0] gpio_out,
  output reg [7:0] uart_char,
  output reg uart_stb,
  output [4:0] pc_vis,
  output [15:0] ir_vis,
  output halt_vis
);
  reg [15:0] imem [0:31];
  reg [7:0]  rf    [0:15];
  reg [7:0]  dmem  [0:63];
  reg [4:0]  pc;
  reg        halt;

  wire [15:0] ir;
  wire [3:0]  op;
  wire [3:0]  rd;
  wire [3:0]  rs;
  wire [3:0]  rt;
  wire [7:0]  imm;

  assign ir      = imem[pc];
  assign op      = ir[15:12];
  assign rd      = ir[11:8];
  assign rs      = ir[7:4];
  assign rt      = ir[3:0];
  assign imm     = ir[7:0];
  assign pc_vis  = pc;
  assign ir_vis  = ir;
  assign halt_vis = halt;

  integer i;
  initial begin
    for (i = 0; i < 16; i = i + 1) rf[i] = 8'd0;
    for (i = 0; i < 64; i = i + 1) dmem[i] = 8'd0;
    for (i = 0; i < 32; i = i + 1) imem[i] = 16'h0000;
    imem[0]  = 16'h7148; // LDI  r1, 'H'
    imem[1]  = 16'hD100; // UART r1
    imem[2]  = 16'h7145; // LDI  r1, 'E'
    imem[3]  = 16'hD100; // UART r1
    imem[4]  = 16'h714C; // LDI  r1, 'L'
    imem[5]  = 16'hD100; // UART r1
    imem[6]  = 16'hD100; // UART r1
    imem[7]  = 16'h714F; // LDI  r1, 'O'
    imem[8]  = 16'hD100; // UART r1
    imem[9]  = 16'h710A; // LDI  r1, '\n'
    imem[10] = 16'hD100; // UART r1
    imem[11] = 16'h72A5; // LDI  r2, 0xA5
    imem[12] = 16'hC200; // OUT  r2
    imem[13] = 16'h7300; // LDI  r3, 0
    imem[14] = 16'h7101; // LDI  r1, 1
    imem[15] = 16'h0331; // ADD  r3, r3, r1
    imem[16] = 16'hC300; // OUT  r3
    imem[17] = 16'hB00F; // JMP  15
  end

  always @(posedge clk) begin
    if (rst) begin
      pc        <= 5'd0;
      halt      <= 1'b0;
      gpio_out  <= 8'd0;
      uart_char <= 8'd0;
      uart_stb  <= 1'b0;
    end else if (halt) begin
      uart_stb <= 1'b0;
    end else begin
      uart_stb <= 1'b0;
      case (op)
        4'h0: rf[rd] <= rf[rs] + rf[rt];
        4'h1: rf[rd] <= rf[rs] - rf[rt];
        4'h2: rf[rd] <= rf[rs] & rf[rt];
        4'h3: rf[rd] <= rf[rs] | rf[rt];
        4'h4: rf[rd] <= rf[rs] ^ rf[rt];
        4'h5: rf[rd] <= rf[rs] << 1;
        4'h6: rf[rd] <= rf[rs] >> 1;
        4'h7: rf[rd] <= imm;
        4'h8: rf[rd] <= dmem[rf[rs]];
        4'h9: dmem[rf[rs]] <= rf[rd];
        4'hC: gpio_out <= rf[rd];
        4'hD: begin
          uart_char <= rf[rd];
          uart_stb  <= 1'b1;
        end
        4'hE: rf[rd] <= gpio_in;
        4'hF: halt <= 1'b1;
        default: ;
      endcase
      if (op == 4'hB) pc <= imm[4:0];
      else if (op == 4'hA && rf[rd] == 8'd0) pc <= imm[4:0];
      else if (op == 4'hF) pc <= pc;
      else pc <= pc + 5'd1;
    end
  end
endmodule
```
## soc — Wishbone SoC

### Where this lives

A master block and a GPIO slave share a Wishbone-style hallway. The master writes. The slave holds the pin values.

### Why you are doing this

You are building “Wishbone SoC”.

The job, in one sentence: Hierarchical master + GPIO slave on a shared addr/data/we fabric.

Why this exists in a chip: Hierarchical master + GPIO slave on a shared addr/data/we fabric.

### The math

The law you must make true (engineers call it REL): Hierarchical master + GPIO slave on a shared addr/data/we fabric.

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
addr — an address, the mailbox number. It is 8 bits, a whole number from 0 to 255.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.
pins — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name soc. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: Hierarchical master + GPIO slave on a shared addr/data/we fabric..

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module gpio_slave, line by line:

reg [7:0] gpio; — storage. A reg keeps its value until a later line writes it.

assign pins = gpio. The left side is not a notebook. It is recomputed whenever the right side changes.

assign rdata = gpio. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) gpio <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (we && addr == 8'h80) gpio <= wdata. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

Module wb_master, line by line:

reg [7:0] cnt; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin — a question. Only the matching branch runs.

cnt <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

we <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

addr <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

wdata <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else begin

cnt <= cnt + 8'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

addr <= 8'h80. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

wdata <= cnt. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

we <= 1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

Module soc, line by line:

wire we; — a wire name for a value that is computed, not stored.

wire [7:0] addr; — a wire name for a value that is computed, not stored.

wire [7:0] wdata; — a wire name for a value that is computed, not stored.

wire [7:0] rdata; — a wire name for a value that is computed, not stored.

wb_master u_mst (

.clk(clk),

.rst(rst),

.we(we),

.addr(addr),

.wdata(wdata)

gpio_slave u_gpio (

.clk(clk),

.rst(rst),

.we(we),

.addr(addr),

.wdata(wdata),

.rdata(rdata),

.pins(gpio)

### Solution code

```verilog
// Mini Wishbone-style SoC: a counter master writes a GPIO slave
// over a shared data/addr/we fabric. Structural Verilog — two
// instances elaborated the way Yosys flattens a hierarchy.
module gpio_slave (
  input clk,
  input rst,
  input we,
  input [7:0] addr,
  input [7:0] wdata,
  output [7:0] rdata,
  output [7:0] pins
);
  reg [7:0] gpio;
  assign pins  = gpio;
  assign rdata = gpio;
  always @(posedge clk) begin
    if (rst) gpio <= 8'd0;
    else if (we && addr == 8'h80) gpio <= wdata;
  end
endmodule

module wb_master (
  input clk,
  input rst,
  output reg we,
  output reg [7:0] addr,
  output reg [7:0] wdata
);
  reg [7:0] cnt;
  always @(posedge clk) begin
    if (rst) begin
      cnt   <= 8'd0;
      we    <= 1'b0;
      addr  <= 8'd0;
      wdata <= 8'd0;
    end else begin
      cnt   <= cnt + 8'd1;
      addr  <= 8'h80;
      wdata <= cnt;
      we    <= 1'b1;
    end
  end
endmodule

module soc (
  input clk,
  input rst,
  output [7:0] gpio
);
  wire we;
  wire [7:0] addr;
  wire [7:0] wdata;
  wire [7:0] rdata;
  wb_master u_mst (
    .clk(clk),
    .rst(rst),
    .we(we),
    .addr(addr),
    .wdata(wdata)
  );
  gpio_slave u_gpio (
    .clk(clk),
    .rst(rst),
    .we(we),
    .addr(addr),
    .wdata(wdata),
    .rdata(rdata),
    .pins(gpio)
  );
endmodule
```
## uart — UART TX

### Where this lives

A serial transmitter. It turns one byte into a row of bits on a single wire: start bit, data, stop bit.

### Why you are doing this

You are building “UART TX”.

The job, in one sentence: Shift-register 8N1 transmitter. Idle-high tx, one bit per cycle.

Why this exists in a chip: Shift-register 8N1 transmitter. Idle-high tx, one bit per cycle.

### The math

The law you must make true (engineers call it REL): Shift-register 8N1 transmitter. Idle-high tx, one bit per cycle.

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
start — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

tx — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
busy — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name uart_tx. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: Shift-register 8N1 transmitter. Idle-high tx, one bit per cycle..

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module uart_tx, line by line:

reg [3:0] bit_idx; — storage. A reg keeps its value until a later line writes it.

reg [9:0] sh; — storage. A reg keeps its value until a later line writes it.

reg busy_r; — storage. A reg keeps its value until a later line writes it.

assign tx = busy_r ? sh[0] : 1'b1. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

assign busy = busy_r. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin — a question. Only the matching branch runs.

busy_r <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

bit_idx <= 4'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

sh <= 10'h3FF. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else begin

if (!busy_r) begin — a question. Only the matching branch runs.

if (start) begin — a question. Only the matching branch runs.

sh <= {1'b1, data, 1'b0}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

busy_r <= 1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

bit_idx <= 4'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else begin

sh <= {1'b1, sh[9:1]}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

bit_idx <= bit_idx + 4'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

if (bit_idx == 4'd9) busy_r <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
// 8N1 UART TX — start + 8 data + stop, one bit per clock
// (lab baud). GTKWave the tx pin; busy holds while shifting.
module uart_tx (
  input clk,
  input rst,
  input start,
  input [7:0] data,
  output tx,
  output busy
);
  reg [3:0] bit_idx;
  reg [9:0] sh;
  reg busy_r;
  assign tx = busy_r ? sh[0] : 1'b1;
  assign busy = busy_r;

  always @(posedge clk) begin
    if (rst) begin
      busy_r  <= 1'b0;
      bit_idx <= 4'd0;
      sh      <= 10'h3FF;
    end else begin
      if (!busy_r) begin
        if (start) begin
          sh      <= {1'b1, data, 1'b0};
          busy_r  <= 1'b1;
          bit_idx <= 4'd0;
        end
      end else begin
        sh      <= {1'b1, sh[9:1]};
        bit_idx <= bit_idx + 4'd1;
        if (bit_idx == 4'd9) busy_r <= 1'b0;
      end
    end
  end
endmodule
```
## alu — ALU datapath

### Where this lives

The calculator inside a CPU. A 3-bit opcode picks add, subtract, AND, OR, XOR, NOT, or a shift.

### Why you are doing this

You are building “ALU datapath”.

The job, in one sentence: Zero-delay combinational unit. Change operands; the netlist settles.

Why this exists in a chip: Zero-delay combinational unit. Change operands; the netlist settles.

### The math

The law you must make true (engineers call it REL): Zero-delay combinational unit. Change operands; the netlist settles.

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

op — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

y — the result this block must show. It is 8 bits, a whole number from 0 to 255.
z — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name alu. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: Zero-delay combinational unit. Change operands; the netlist settles..

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module alu, line by line:

always @(*) — recompute whenever any input you read changes. Use = here, not <=. This is still combinational: no memory.

case (op) — pick one branch by the value in the parentheses. Like a menu.

3'd0: y = a + b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. + is binary addition.

3'd1: y = a - b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. − is subtraction.

3'd2: y = a & b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. & means AND: 1 only when both sides are 1.

3'd3: y = a | b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. | means OR: 1 when either side is 1.

3'd4: y = a ^ b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. ^ means XOR: 1 when the bits are different.

3'd5: y = ~a. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. ~ flips every bit.

3'd6: y = a << 1. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. << shifts left (multiply by 2 per place).

default: y = a; — the branch for a value you did not list, so an illegal state cannot get stuck.

if (y = = 8'd0) z = 1'b1. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

else z = 1'b0. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

### Solution code

```verilog
// Combinational ALU + zero flag. Poke op/a/b on the right;
// the event queue settles assign/always @(*) in zero time.
module alu (
  input  [2:0] op,
  input  [7:0] a,
  input  [7:0] b,
  output reg [7:0] y,
  output reg z
);
  always @(*) begin
    case (op)
      3'd0: y = a + b;
      3'd1: y = a - b;
      3'd2: y = a & b;
      3'd3: y = a | b;
      3'd4: y = a ^ b;
      3'd5: y = ~a;
      3'd6: y = a << 1;
      default: y = a;
    endcase
    if (y == 8'd0) z = 1'b1;
    else z = 1'b0;
  end
endmodule
```
## blink — GPIO blinker

### Where this lives

A counter tied to lights. Every clock tick the number goes up by 1, and the LEDs show those bits.

### Why you are doing this

You are building “GPIO blinker”.

The job, in one sentence: Registered counter on the LED bus. Step the clock to watch the pads.

Why this exists in a chip: Registered counter on the LED bus. Step the clock to watch the pads.

### The math

The law you must make true (engineers call it REL): Registered counter on the LED bus. Step the clock to watch the pads.

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

led — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name blink. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: Registered counter on the LED bus. Step the clock to watch the pads..

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module blink, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin — a question. Only the matching branch runs.

led <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else begin

led <= led + 8'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
// GPIO blinker — 8-bit free-running counter on the pad ring.
// Models a synthesizable always @(posedge clk) block the way
// Icarus Verilog would schedule it: sample, NBA update, settle.
module blink (
  input clk,
  input rst,
  output reg [7:0] led
);
  always @(posedge clk) begin
    if (rst) begin
      led <= 8'd0;
    end else begin
      led <= led + 8'd1;
    end
  end
endmodule
```
