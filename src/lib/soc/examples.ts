export type DieBlock = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "core" | "mem" | "io" | "alu" | "bus" | "clk";
  nets: { label: string; net: string }[];
};

export type DieLink = { from: string; to: string };

export type InputDriver = {
  name: string;
  width: number;
  value: number;
};

export type Stimulus = { at: number; poke: Record<string, number> };

export type Example = {
  id: string;
  name: string;
  blurb: string;
  top: string;
  source: string;
  probes: string[];
  drivers: InputDriver[];
  stimulus?: Stimulus[];
  runCycles: number;
  die: { blocks: DieBlock[]; links: DieLink[] };
  memViews: string[];
  isa?: boolean;
  chapter?: "lab" | "tapeout";
  diff?: string;
  contract?: { i: string; o: string; rel: string };
  why?: string;
  clkNote?: string;
  fail?: string;
  flow?: string;
};

const SCRATCH = `// Your design. Edit every line, then Elaborate.
// The add becomes XOR, AND, and OR gates. The always becomes flip-flops.
// Open SDC. A short clock makes slack negative. Raise the period, or shorten the logic.
module scratch (
  input clk,
  input rst,
  input [3:0] a,
  input [3:0] b,
  output reg [3:0] y
);
  wire [3:0] sum;
  assign sum = a + b;
  always @(posedge clk) begin
    if (rst) y <= 4'd0;
    else y <= sum;
  end
endmodule
`;

const BLINK = `// GPIO blinker — 8-bit free-running counter on the pad ring.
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
`;

const ALU = `// Combinational ALU + zero flag. Poke op/a/b on the right;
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
`;

const UART = `// 8N1 UART TX — start + 8 data + stop, one bit per clock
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
`;

// PicoCore 16-bit ISA:
// [15:12] op  [11:8] rd  [7:4] rs  [3:0] rt
// I-type uses [7:0] imm (LDI/JMP/JZ)
const PICO = `// PicoSoC — tiny 8-bit core + IMEM + DMEM + GPIO + UART.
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
    imem[9]  = 16'h710A; // LDI  r1, '\\n'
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
`;

const BUS = `// Mini Wishbone-style SoC: a counter master writes a GPIO slave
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
`;

export const EXAMPLES: Example[] = [
  {
    id: "picocore",
    name: "PicoSoC",
    blurb: "8-bit core, ROM, RAM, UART, GPIO. Prints HELLO then blinks the pads.",
    top: "picocore",
    source: PICO,
    probes: ["clk", "rst", "pc_vis", "ir_vis", "gpio_out", "uart_char", "uart_stb", "halt_vis"],
    drivers: [{ name: "gpio_in", width: 8, value: 0 }],
    runCycles: 28,
    memViews: ["imem", "rf", "dmem"],
    isa: true,
    die: {
      blocks: [
        { id: "core", label: "PICOCORE", sub: "8-bit RISC", x: 8, y: 10, w: 42, h: 46, kind: "core", nets: [
          { label: "PC", net: "pc_vis" },
          { label: "IR", net: "ir_vis" },
          { label: "HALT", net: "halt_vis" },
        ]},
        { id: "imem", label: "IMEM", sub: "32 × 16b", x: 54, y: 10, w: 38, h: 22, kind: "mem", nets: [
          { label: "IR", net: "ir_vis" },
        ]},
        { id: "rf", label: "REGFILE", sub: "16 × 8b", x: 54, y: 36, w: 38, h: 20, kind: "mem", nets: [] },
        { id: "bus", label: "FABRIC", sub: "addr · data · we", x: 8, y: 60, w: 84, h: 10, kind: "bus", nets: [] },
        { id: "dmem", label: "DMEM", sub: "64 × 8b", x: 8, y: 74, w: 26, h: 18, kind: "mem", nets: [] },
        { id: "uart", label: "UART", sub: "MMIO $D", x: 38, y: 74, w: 26, h: 18, kind: "io", nets: [
          { label: "CHAR", net: "uart_char" },
          { label: "STB", net: "uart_stb" },
        ]},
        { id: "gpio", label: "GPIO", sub: "pads", x: 68, y: 74, w: 24, h: 18, kind: "io", nets: [
          { label: "OUT", net: "gpio_out" },
        ]},
      ],
      links: [
        { from: "core", to: "imem" },
        { from: "core", to: "rf" },
        { from: "core", to: "bus" },
        { from: "bus", to: "dmem" },
        { from: "bus", to: "uart" },
        { from: "bus", to: "gpio" },
      ],
    },
  },
  {
    id: "soc",
    name: "Wishbone SoC",
    blurb: "Hierarchical master + GPIO slave on a shared addr/data/we fabric.",
    top: "soc",
    source: BUS,
    probes: ["clk", "rst", "gpio", "we", "addr", "wdata"],
    drivers: [],
    runCycles: 24,
    memViews: [],
    die: {
      blocks: [
        { id: "mst", label: "WB MASTER", sub: "u_mst", x: 8, y: 14, w: 40, h: 36, kind: "core", nets: [
          { label: "WE", net: "we" },
          { label: "ADDR", net: "addr" },
          { label: "WDATA", net: "wdata" },
        ]},
        { id: "gpio", label: "GPIO SLAVE", sub: "u_gpio @ 0x80", x: 54, y: 14, w: 38, h: 36, kind: "io", nets: [
          { label: "PINS", net: "gpio" },
        ]},
        { id: "bus", label: "WISHBONE", sub: "cyc · we · addr · data", x: 8, y: 60, w: 84, h: 28, kind: "bus", nets: [
          { label: "ADDR", net: "addr" },
          { label: "DATA", net: "wdata" },
        ]},
      ],
      links: [
        { from: "mst", to: "bus" },
        { from: "bus", to: "gpio" },
      ],
    },
  },
  {
    id: "uart",
    name: "UART TX",
    blurb: "Shift-register 8N1 transmitter. Idle-high tx, one bit per cycle.",
    top: "uart_tx",
    source: UART,
    probes: ["clk", "rst", "start", "data", "tx", "busy", "bit_idx"],
    drivers: [
      { name: "start", width: 1, value: 0 },
      { name: "data", width: 8, value: 0x41 },
    ],
    stimulus: [
      { at: 3, poke: { start: 1 } },
      { at: 4, poke: { start: 0 } },
    ],
    runCycles: 24,
    memViews: [],
    die: {
      blocks: [
        { id: "sh", label: "SHIFTER", sub: "10-bit {stop,data,start}", x: 8, y: 16, w: 50, h: 50, kind: "core", nets: [
          { label: "BUSY", net: "busy" },
          { label: "IDX", net: "bit_idx" },
        ]},
        { id: "pad", label: "TX PAD", sub: "idle 1", x: 64, y: 16, w: 28, h: 50, kind: "io", nets: [
          { label: "TX", net: "tx" },
        ]},
        { id: "ctl", label: "BAUD", sub: "1 bit / clk", x: 8, y: 72, w: 84, h: 18, kind: "clk", nets: [
          { label: "START", net: "start" },
        ]},
      ],
      links: [
        { from: "ctl", to: "sh" },
        { from: "sh", to: "pad" },
      ],
    },
  },
  {
    id: "alu",
    name: "ALU datapath",
    blurb: "Zero-delay combinational unit. Change operands; the netlist settles.",
    top: "alu",
    source: ALU,
    probes: ["op", "a", "b", "y", "z"],
    drivers: [
      { name: "op", width: 3, value: 0 },
      { name: "a", width: 8, value: 0x12 },
      { name: "b", width: 8, value: 0x34 },
    ],
    runCycles: 0,
    memViews: [],
    die: {
      blocks: [
        { id: "a", label: "OPA", sub: "a[7:0]", x: 6, y: 18, w: 22, h: 28, kind: "io", nets: [{ label: "A", net: "a" }] },
        { id: "b", label: "OPB", sub: "b[7:0]", x: 6, y: 54, w: 22, h: 28, kind: "io", nets: [{ label: "B", net: "b" }] },
        { id: "alu", label: "ALU", sub: "add · sub · logic", x: 36, y: 22, w: 34, h: 56, kind: "alu", nets: [
          { label: "OP", net: "op" },
          { label: "Y", net: "y" },
        ]},
        { id: "y", label: "RESULT", sub: "y · Z", x: 76, y: 28, w: 18, h: 44, kind: "io", nets: [
          { label: "Y", net: "y" },
          { label: "Z", net: "z" },
        ]},
      ],
      links: [
        { from: "a", to: "alu" },
        { from: "b", to: "alu" },
        { from: "alu", to: "y" },
      ],
    },
  },
  {
    id: "blink",
    name: "GPIO blinker",
    blurb: "Registered counter on the LED bus. Step the clock to watch the pads.",
    top: "blink",
    source: BLINK,
    probes: ["clk", "rst", "led"],
    drivers: [],
    runCycles: 20,
    memViews: [],
    die: {
      blocks: [
        { id: "cnt", label: "COUNTER", sub: "always posedge", x: 10, y: 22, w: 44, h: 56, kind: "core", nets: [
          { label: "LED", net: "led" },
        ]},
        { id: "led", label: "LED PADS", sub: "[7:0]", x: 62, y: 22, w: 28, h: 56, kind: "io", nets: [
          { label: "OUT", net: "led" },
        ]},
      ],
      links: [{ from: "cnt", to: "led" }],
    },
  },
  {
    id: "scratch",
    name: "Scratch",
    blurb: "Your own block. Edit the Verilog, Elaborate, then walk Spec through GDS. The SDC clock shows a late path in red. Lengthen the period or shorten the logic until slack is positive.",
    top: "scratch",
    source: SCRATCH,
    probes: ["clk", "rst", "a", "b", "y"],
    drivers: [],
    runCycles: 8,
    memViews: [],
    die: {
      blocks: [
        { id: "cnt", label: "SCRATCH", sub: "your RTL", x: 18, y: 28, w: 64, h: 44, kind: "core", nets: [
          { label: "Y", net: "y" },
        ]},
      ],
      links: [],
    },
  },
];

export function exampleById(id: string): Example {
  return EXAMPLES.find((e) => e.id === id) ?? EXAMPLES[0]!;
}

export const ISA = [
  { op: "0", mnem: "ADD",  fmt: "rd, rs, rt",  note: "rd = rs + rt" },
  { op: "1", mnem: "SUB",  fmt: "rd, rs, rt",  note: "rd = rs − rt" },
  { op: "2", mnem: "AND",  fmt: "rd, rs, rt",  note: "rd = rs & rt" },
  { op: "3", mnem: "OR",   fmt: "rd, rs, rt",  note: "rd = rs | rt" },
  { op: "4", mnem: "XOR",  fmt: "rd, rs, rt",  note: "rd = rs ^ rt" },
  { op: "5", mnem: "SHL",  fmt: "rd, rs",      note: "rd = rs << 1" },
  { op: "6", mnem: "SHR",  fmt: "rd, rs",      note: "rd = rs >> 1" },
  { op: "7", mnem: "LDI",  fmt: "rd, imm8",    note: "rd = imm" },
  { op: "8", mnem: "LD",   fmt: "rd, [rs]",    note: "rd = dmem[rs]" },
  { op: "9", mnem: "ST",   fmt: "[rs], rd",    note: "dmem[rs] = rd" },
  { op: "A", mnem: "JZ",   fmt: "rd, imm",     note: "if rd==0 pc=imm" },
  { op: "B", mnem: "JMP",  fmt: "imm",         note: "pc = imm" },
  { op: "C", mnem: "OUT",  fmt: "rd",          note: "gpio = rd" },
  { op: "D", mnem: "UART", fmt: "rd",          note: "uart = rd" },
  { op: "E", mnem: "IN",   fmt: "rd",          note: "rd = gpio_in" },
  { op: "F", mnem: "HALT", fmt: "",            note: "stop core" },
];

const MNEM = ISA.map((r) => r.mnem);

export function disasm(word: number): string {
  const op = (word >> 12) & 0xf;
  const rd = (word >> 8) & 0xf;
  const rs = (word >> 4) & 0xf;
  const rt = word & 0xf;
  const imm = word & 0xff;
  const m = MNEM[op] ?? "???";
  switch (op) {
    case 7:
      return `${m}  r${rd}, 0x${imm.toString(16).padStart(2, "0")}`;
    case 8:
      return `${m}   r${rd}, [r${rs}]`;
    case 9:
      return `${m}   [r${rs}], r${rd}`;
    case 10:
      return `${m}   r${rd}, ${imm}`;
    case 11:
      return `${m}  ${imm}`;
    case 12:
    case 13:
    case 14:
      return `${m}  r${rd}`;
    case 15:
      return m;
    case 5:
    case 6:
      return `${m}  r${rd}, r${rs}`;
    default:
      return `${m}  r${rd}, r${rs}, r${rt}`;
  }
}
