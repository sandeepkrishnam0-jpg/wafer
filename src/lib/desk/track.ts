import type { Example } from "../soc/examples.ts";
import { Simulator } from "../verilog/index.ts";

export type DeskStage = "Blocks" | "Handshake" | "Crossing" | "Checks" | "Timing" | "Chip";

export type DeskNote = { ok: boolean; note: string };

export type DeskStop = {
  id: string;
  stage: DeskStage;
  title: string;
  coach: string;
  starter: string;
  answer: string;
  top: string;
  probes: string[];
  check: (sim: Simulator) => DeskNote;
};

const KEY = "wafer-desk-v1";

export function readDeskProgress(): Record<string, "ac"> {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Record<string, "ac">) : {};
  } catch {
    return {};
  }
}

export function markDesk(id: string, ok: boolean, prev: Record<string, "ac">): Record<string, "ac"> {
  const next = { ...prev };
  if (ok) next[id] = "ac";
  else delete next[id];
  if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

function boot(sim: Simulator) {
  sim.resetHarness();
  sim.stepCycle();
  sim.stepCycle();
}

function n(sim: Simulator, name: string): number | undefined {
  const v = sim.peek(name)?.toInt();
  return v == null ? undefined : v;
}

function fifo(sim: Simulator): DeskNote {
  boot(sim);
  if (n(sim, "empty") !== 1 || n(sim, "full") !== 0) {
    return { ok: false, note: "After reset the line is empty, not full." };
  }
  sim.poke("rd", 0);
  const words = [0x11, 0x22, 0x33, 0x44];
  for (const w of words) {
    sim.poke("wr", 1);
    sim.poke("din", w);
    sim.stepCycle();
  }
  sim.poke("wr", 0);
  if (n(sim, "full") !== 1) return { ok: false, note: "Four writes into a depth-4 line should raise full." };
  if (n(sim, "dout") !== 0x11) return { ok: false, note: `The oldest word should still be 0x11. I read ${n(sim, "dout") ?? "x"}.` };
  sim.poke("wr", 1);
  sim.poke("rd", 1);
  sim.poke("din", 0xab);
  sim.stepCycle();
  if (n(sim, "full") !== 1 || n(sim, "dout") !== 0x22) {
    return { ok: false, note: "Full, but a read and a write share the clock. The write must land and the oldest word must leave." };
  }
  sim.poke("wr", 0);
  const rest = [0x22, 0x33, 0x44, 0xab];
  for (const w of rest) {
    if (n(sim, "dout") !== w) return { ok: false, note: `Expected ${w.toString(16)}, read ${n(sim, "dout") ?? "x"}. Order is first in, first out.` };
    sim.stepCycle();
  }
  if (n(sim, "empty") !== 1) return { ok: false, note: "Those four reads should empty the line." };
  return { ok: true, note: "Depth 4, in order, and a push plus a pop on a full line both happen." };
}

function arb(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("req", 0b0101);
  sim.stepCycle();
  if (n(sim, "gnt") !== 0b0001) return { ok: false, note: `req bits 0 and 2. First grant should be bit 0. I saw ${n(sim, "gnt") ?? "x"}.` };
  sim.stepCycle();
  if (n(sim, "gnt") !== 0b0100) return { ok: false, note: "Same request. The next grant must move to bit 2, not stick on bit 0." };
  sim.stepCycle();
  if (n(sim, "gnt") !== 0b0001) return { ok: false, note: "After bit 2, the search wraps and bit 0 wins again." };
  sim.poke("req", 0);
  sim.stepCycle();
  if (n(sim, "gnt") !== 0) return { ok: false, note: "No request, no grant." };
  return { ok: true, note: "One grant, only if asked, and the winner walks around the table." };
}

function slice(sim: Simulator): DeskNote {
  boot(sim);
  if (n(sim, "in_ready") !== 1 || n(sim, "out_valid") !== 0) {
    return { ok: false, note: "Empty slice: in_ready is 1, out_valid is 0." };
  }
  sim.poke("in_valid", 1);
  sim.poke("in_data", 0xa5);
  sim.poke("out_ready", 0);
  sim.stepCycle();
  if (n(sim, "out_valid") !== 1 || n(sim, "out_data") !== 0xa5 || n(sim, "in_ready") !== 0) {
    return { ok: false, note: "The beat sat down. out holds 0xA5, and in_ready drops because the downstream is not ready." };
  }
  sim.poke("in_data", 0xff);
  sim.stepCycle();
  if (n(sim, "out_data") !== 0xa5) return { ok: false, note: "A new din must not overwrite a beat that has not been taken." };
  sim.poke("out_ready", 1);
  sim.poke("in_valid", 0);
  sim.stepCycle();
  if (n(sim, "out_valid") !== 0) return { ok: false, note: "Downstream took the beat. out_valid should fall." };
  return { ok: true, note: "One beat, held until ready. That is a valid/ready slice." };
}

function sync2(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("d", 1);
  if (n(sim, "q") === 1) return { ok: false, note: "q followed d in the same moment. A synchronizer waits for clocks." };
  sim.stepCycle();
  if (n(sim, "q") !== 0) return { ok: false, note: "One clock is only the first flop. q must still be 0." };
  sim.stepCycle();
  if (n(sim, "q") !== 1) return { ok: false, note: "The second clock should copy d through to q." };
  sim.poke("d", 0);
  sim.stepCycle();
  if (n(sim, "q") !== 1) return { ok: false, note: "Falling d also takes two clocks. q should still be 1." };
  sim.stepCycle();
  if (n(sim, "q") !== 0) return { ok: false, note: "Second clock after d fell: q should be 0." };
  return { ok: true, note: "Two flops. The other clock domain will not see a runt. This lab has one clock, so you can see both stages." };
}

function gray(sim: Simulator): DeskNote {
  boot(sim);
  if (n(sim, "g") !== 0) return { ok: false, note: "Reset leaves the Gray count at 0." };
  const expect = [0b001, 0b011, 0b010, 0b110, 0b111, 0b101, 0b100, 0b000];
  let prev = 0;
  for (const g of expect) {
    sim.stepCycle();
    const got = n(sim, "g");
    if (got !== g) return { ok: false, note: `Wanted Gray ${g.toString(2).padStart(3, "0")}, saw ${got?.toString(2) ?? "x"}.` };
    const flips = got ^ prev;
    if (flips !== 1 && flips !== 2 && flips !== 4) return { ok: false, note: "More than one bit changed. That is a binary count, not Gray." };
    prev = g;
  }
  return { ok: true, note: "Eight steps, one bit each time, then back to 0. That pointer can cross a clock." };
}

function keep(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("valid", 1);
  sim.poke("ready", 0);
  sim.stepCycle();
  sim.stepCycle();
  if (n(sim, "bad") !== 0) return { ok: false, note: "valid stayed 1 while ready was 0. That is legal. bad must stay 0." };
  sim.poke("valid", 0);
  sim.stepCycle();
  if (n(sim, "bad") !== 1) return { ok: false, note: "valid fell before ready. The beat vanished. bad should rise." };
  boot(sim);
  sim.poke("valid", 1);
  sim.poke("ready", 1);
  sim.stepCycle();
  sim.poke("valid", 0);
  sim.stepCycle();
  if (n(sim, "bad") !== 0) return { ok: false, note: "ready was 1, so the beat was taken. Dropping valid after that is fine." };
  return { ok: true, note: "A beat may leave only when ready is 1. That is the assertion a company writes in SystemVerilog. Here bad is the flag." };
}

function pipe(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("a", 2);
  sim.poke("b", 3);
  if (n(sim, "y") === 5) return { ok: false, note: "y became 5 with no new clock. The adder is still a long cloud. Register it." };
  sim.stepCycle();
  if (n(sim, "y") !== 5) return { ok: false, note: "One clock later y should be a+b = 5." };
  sim.poke("a", 10);
  sim.poke("b", 1);
  sim.stepCycle();
  if (n(sim, "y") !== 11) return { ok: false, note: "Next clock should show 11." };
  return { ok: true, note: "The sum waits for a clock. You spent one cycle and cut the long path. A timer would call that slack." };
}

function ice(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("en", 0);
  sim.poke("d", 0x5a);
  sim.stepCycle();
  if (n(sim, "q") !== 0) return { ok: false, note: "en is 0. q must hold. A clock enable is how you keep a register quiet." };
  sim.poke("en", 1);
  sim.stepCycle();
  if (n(sim, "q") !== 0x5a) return { ok: false, note: "en is 1. q should copy d." };
  sim.poke("en", 0);
  sim.poke("d", 0xff);
  sim.stepCycle();
  if (n(sim, "q") !== 0x5a) return { ok: false, note: "en fell. q should still be 0x5A." };
  return { ok: true, note: "The register clocks only when asked. Later a power format turns that enable into a switch. Today it is just RTL." };
}

function regs(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("wr", 1);
  sim.poke("waddr", 2);
  sim.poke("wdata", 0x5a);
  sim.stepCycle();
  sim.poke("wr", 0);
  sim.poke("raddr", 2);
  if (n(sim, "rdata") !== 0x5a) return { ok: false, note: "Write address 2, data 0x5A. A read of address 2 should return it." };
  sim.poke("raddr", 0);
  if (n(sim, "rdata") !== 0) return { ok: false, note: "Address 0 was never written. It should read 0." };
  sim.poke("wr", 1);
  sim.poke("waddr", 0);
  sim.poke("wdata", 0x0f);
  sim.stepCycle();
  if (n(sim, "rdata") !== 0x0f) return { ok: false, note: "Address 0 should now be 0x0F." };
  sim.poke("raddr", 2);
  if (n(sim, "rdata") !== 0x5a) return { ok: false, note: "Writing address 0 must not wipe address 2." };
  return { ok: true, note: "Four registers, one write port, a combo read. An AXI-Lite slave is this plus the handshake you already wrote." };
}

function cache(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("we", 1);
  sim.poke("addr", 0b000100);
  sim.poke("din", 0x11);
  sim.stepCycle();
  sim.poke("we", 0);
  if (n(sim, "hit") !== 1 || n(sim, "dout") !== 0x11) {
    return { ok: false, note: "Same address just written should hit and return 0x11." };
  }
  sim.poke("addr", 0b001000);
  if (n(sim, "hit") !== 0) return { ok: false, note: "Same index, different tag. That is a miss." };
  sim.poke("addr", 0b000101);
  sim.poke("we", 1);
  sim.poke("din", 0x22);
  sim.stepCycle();
  sim.poke("we", 0);
  sim.poke("addr", 0b000100);
  if (n(sim, "hit") !== 1 || n(sim, "dout") !== 0x11) return { ok: false, note: "The other index must not evict the first line." };
  return { ok: true, note: "Direct-mapped. Index picks the line, tag says it is the right address, valid says it was filled." };
}

function cpu(sim: Simulator): DeskNote {
  boot(sim);
  sim.poke("stall", 0);
  sim.poke("issue", 1);
  sim.poke("op", 0);
  sim.poke("a", 2);
  sim.poke("b", 3);
  sim.stepCycle();
  if (n(sim, "out_valid") !== 0 || n(sim, "y") === 5) {
    return { ok: false, note: "Add 2+3 is in the first stage only. y must not be 5 yet, and out_valid stays 0." };
  }
  sim.stepCycle();
  if (n(sim, "out_valid") !== 1 || n(sim, "y") !== 5) return { ok: false, note: "Second clock: the add retires. y is 5, out_valid is 1." };
  sim.poke("op", 1);
  sim.poke("a", 0xf0);
  sim.poke("b", 0x0f);
  sim.stepCycle();
  sim.poke("stall", 1);
  sim.stepCycle();
  if (n(sim, "y") === 0) return { ok: false, note: "Stall must freeze the pipe. The AND should not appear, and the old result should hold." };
  const held = n(sim, "y");
  sim.stepCycle();
  if (n(sim, "y") !== held) return { ok: false, note: "Another stalled clock must not move y." };
  sim.poke("stall", 0);
  sim.stepCycle();
  if (n(sim, "out_valid") !== 1 || n(sim, "y") !== 0) return { ok: false, note: "Stall released. The AND of 0xF0 and 0x0F is 0, and out_valid is 1." };
  return { ok: true, note: "Two stages, one stall. A short pipeline you can put next to a block diagram." };
}

export const DESK: DeskStop[] = [
  {
    id: "desk-fifo",
    stage: "Blocks",
    title: "The line",
    coach: "A depth-4 byte FIFO. wr pushes din when there is room. rd pops. dout is the oldest byte. full and empty tell the truth. On a full line, a read and a write in the same clock must both happen. Check pushes 0x11, 0x22, 0x33, 0x44, then writes 0xAB while reading.",
    top: "desk_fifo",
    probes: ["wr", "rd", "din", "dout", "full", "empty"],
    starter: `module desk_fifo (
  input clk,
  input rst,
  input wr,
  input rd,
  input [7:0] din,
  output [7:0] dout,
  output full,
  output empty
);
  assign dout = 8'd0;
  assign full = 1'b0;
  assign empty = 1'b1;
endmodule
`,
    answer: `module desk_fifo (
  input clk,
  input rst,
  input wr,
  input rd,
  input [7:0] din,
  output [7:0] dout,
  output full,
  output empty
);
  reg [7:0] mem [0:3];
  reg [1:0] wptr;
  reg [1:0] rptr;
  reg [2:0] count;
  integer i;
  initial for (i = 0; i < 4; i = i + 1) mem[i] = 8'd0;
  assign empty = (count == 3'd0);
  assign full = (count == 3'd4);
  assign dout = mem[rptr];
  wire do_wr = wr && (!full || rd);
  wire do_rd = rd && !empty;
  always @(posedge clk) begin
    if (rst) begin
      wptr <= 2'd0;
      rptr <= 2'd0;
      count <= 3'd0;
    end else begin
      if (do_wr) begin
        mem[wptr] <= din;
        wptr <= wptr + 2'd1;
      end
      if (do_rd) rptr <= rptr + 2'd1;
      if (do_wr && !do_rd) count <= count + 3'd1;
      else if (!do_wr && do_rd) count <= count - 3'd1;
    end
  end
endmodule
`,
    check: fifo,
  },
  {
    id: "desk-arb",
    stage: "Blocks",
    title: "Whose turn",
    coach: "Four requesters, one grant, registered on the clock. The search starts at bit 0, then just after whoever won last time, and it wraps. A grant bit may be 1 only when that request is 1. No request means gnt is 0.",
    top: "desk_arb",
    probes: ["req", "gnt"],
    starter: `module desk_arb (
  input clk,
  input rst,
  input [3:0] req,
  output reg [3:0] gnt
);
  always @(posedge clk) begin
    if (rst) gnt <= 4'b0000;
    else gnt <= 4'b0000;
  end
endmodule
`,
    answer: `module desk_arb (
  input clk,
  input rst,
  input [3:0] req,
  output reg [3:0] gnt
);
  reg [1:0] rr;
  reg [3:0] nxt;
  always @(*) begin
    nxt = 4'b0000;
    if (rr == 2'd0) begin
      if (req[0]) nxt = 4'b0001;
      else if (req[1]) nxt = 4'b0010;
      else if (req[2]) nxt = 4'b0100;
      else if (req[3]) nxt = 4'b1000;
    end else if (rr == 2'd1) begin
      if (req[1]) nxt = 4'b0010;
      else if (req[2]) nxt = 4'b0100;
      else if (req[3]) nxt = 4'b1000;
      else if (req[0]) nxt = 4'b0001;
    end else if (rr == 2'd2) begin
      if (req[2]) nxt = 4'b0100;
      else if (req[3]) nxt = 4'b1000;
      else if (req[0]) nxt = 4'b0001;
      else if (req[1]) nxt = 4'b0010;
    end else begin
      if (req[3]) nxt = 4'b1000;
      else if (req[0]) nxt = 4'b0001;
      else if (req[1]) nxt = 4'b0010;
      else if (req[2]) nxt = 4'b0100;
    end
  end
  always @(posedge clk) begin
    if (rst) begin
      rr <= 2'd0;
      gnt <= 4'b0000;
    end else begin
      gnt <= nxt;
      if (nxt[0]) rr <= 2'd1;
      else if (nxt[1]) rr <= 2'd2;
      else if (nxt[2]) rr <= 2'd3;
      else if (nxt[3]) rr <= 2'd0;
    end
  end
endmodule
`,
    check: arb,
  },
  {
    id: "desk-slice",
    stage: "Handshake",
    title: "Do not drop the beat",
    coach: "in_valid and in_data offer a byte. out_valid and out_data present it. in_ready is 1 when you can take a new byte. out_ready is 1 when the next stage takes yours. If out_ready is 0, hold the byte. Do not overwrite it.",
    top: "desk_slice",
    probes: ["in_valid", "in_ready", "in_data", "out_valid", "out_ready", "out_data"],
    starter: `module desk_slice (
  input clk,
  input rst,
  input in_valid,
  input [7:0] in_data,
  output in_ready,
  output reg out_valid,
  output reg [7:0] out_data,
  input out_ready
);
  assign in_ready = 1'b1;
  always @(posedge clk) begin
    if (rst) begin
      out_valid <= 1'b0;
      out_data <= 8'd0;
    end
  end
endmodule
`,
    answer: `module desk_slice (
  input clk,
  input rst,
  input in_valid,
  input [7:0] in_data,
  output in_ready,
  output reg out_valid,
  output reg [7:0] out_data,
  input out_ready
);
  assign in_ready = !out_valid || out_ready;
  always @(posedge clk) begin
    if (rst) begin
      out_valid <= 1'b0;
      out_data <= 8'd0;
    end else if (in_valid && in_ready) begin
      out_data <= in_data;
      out_valid <= 1'b1;
    end else if (out_valid && out_ready) begin
      out_valid <= 1'b0;
    end
  end
endmodule
`,
    check: slice,
  },
  {
    id: "desk-sync",
    stage: "Crossing",
    title: "Two clocks late",
    coach: "d comes from a clock you do not own. q is d after two rising edges of clk, and not before. Reset clears both flops. An async FIFO uses this on the pointer. This lab has one clock so you can watch both stages.",
    top: "desk_sync",
    probes: ["d", "q"],
    starter: `module desk_sync (
  input clk,
  input rst,
  input d,
  output q
);
  assign q = d;
endmodule
`,
    answer: `module desk_sync (
  input clk,
  input rst,
  input d,
  output q
);
  reg q1;
  reg q2;
  assign q = q2;
  always @(posedge clk) begin
    if (rst) begin
      q1 <= 1'b0;
      q2 <= 1'b0;
    end else begin
      q1 <= d;
      q2 <= q1;
    end
  end
endmodule
`,
    check: sync2,
  },
  {
    id: "desk-gray",
    stage: "Crossing",
    title: "One bit moves",
    coach: "A 3-bit Gray counter. Reset is 000. Each clock changes exactly one bit: 001, 011, 010, 110, 111, 101, 100, then 000. Binary counts flip two bits and a second clock can sample a value that never existed.",
    top: "desk_gray",
    probes: ["g"],
    starter: `module desk_gray (
  input clk,
  input rst,
  output reg [2:0] g
);
  always @(posedge clk) begin
    if (rst) g <= 3'b000;
    else g <= g + 3'b001;
  end
endmodule
`,
    answer: `module desk_gray (
  input clk,
  input rst,
  output reg [2:0] g
);
  reg [2:0] bin;
  always @(posedge clk) begin
    if (rst) begin
      bin <= 3'b000;
      g <= 3'b000;
    end else begin
      bin <= bin + 3'b001;
      case (bin)
        3'd0: g <= 3'b001;
        3'd1: g <= 3'b011;
        3'd2: g <= 3'b010;
        3'd3: g <= 3'b110;
        3'd4: g <= 3'b111;
        3'd5: g <= 3'b101;
        3'd6: g <= 3'b100;
        default: g <= 3'b000;
      endcase
    end
  end
endmodule
`,
    check: gray,
  },
  {
    id: "desk-keep",
    stage: "Checks",
    title: "The beat stays",
    coach: "If valid is 1 and ready is 0, valid must still be 1 on the next clock. bad rises on the clock where that rule breaks. A finished transfer (ready was 1) may drop valid. Companies write this as an assertion. You write it as a flag the wave can show.",
    top: "desk_keep",
    probes: ["valid", "ready", "bad"],
    starter: `module desk_keep (
  input clk,
  input rst,
  input valid,
  input ready,
  output reg bad
);
  always @(posedge clk) begin
    if (rst) bad <= 1'b0;
    else bad <= 1'b0;
  end
endmodule
`,
    answer: `module desk_keep (
  input clk,
  input rst,
  input valid,
  input ready,
  output reg bad
);
  reg seen;
  always @(posedge clk) begin
    if (rst) begin
      seen <= 1'b0;
      bad <= 1'b0;
    end else begin
      bad <= seen && !valid;
      if (valid && !ready) seen <= 1'b1;
      else if (valid && ready) seen <= 1'b0;
    end
  end
endmodule
`,
    check: keep,
  },
  {
    id: "desk-pipe",
    stage: "Timing",
    title: "Cut the long path",
    coach: "y is a+b, but not in the same moment. The adder was the path that would miss the clock. Register the sum. Check sets a=2 and b=3 and refuses a y that becomes 5 before the next clock.",
    top: "desk_pipe",
    probes: ["a", "b", "y"],
    starter: `module desk_pipe (
  input clk,
  input rst,
  input [7:0] a,
  input [7:0] b,
  output [7:0] y
);
  assign y = a + b;
endmodule
`,
    answer: `module desk_pipe (
  input clk,
  input rst,
  input [7:0] a,
  input [7:0] b,
  output reg [7:0] y
);
  always @(posedge clk) begin
    if (rst) y <= 8'd0;
    else y <= a + b;
  end
endmodule
`,
    check: pipe,
  },
  {
    id: "desk-ice",
    stage: "Timing",
    title: "Clock only when asked",
    coach: "q copies d only when en is 1. When en is 0, q holds through the clock. Do not build a gated clock. Use the enable inside the always block. A power intent file later names this register. The RTL is what you can simulate today.",
    top: "desk_ice",
    probes: ["en", "d", "q"],
    starter: `module desk_ice (
  input clk,
  input rst,
  input en,
  input [7:0] d,
  output reg [7:0] q
);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= d;
  end
endmodule
`,
    answer: `module desk_ice (
  input clk,
  input rst,
  input en,
  input [7:0] d,
  output reg [7:0] q
);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else if (en) q <= d;
  end
endmodule
`,
    check: ice,
  },
  {
    id: "desk-regs",
    stage: "Chip",
    title: "Four mailboxes",
    coach: "Four bytes. wr with waddr and wdata stores one of them on the clock. raddr reads rdata with no clock. Writing one address must leave the others alone. A real AXI-Lite slave is this file plus the valid/ready slice.",
    top: "desk_regs",
    probes: ["wr", "waddr", "wdata", "raddr", "rdata"],
    starter: `module desk_regs (
  input clk,
  input rst,
  input wr,
  input [1:0] waddr,
  input [7:0] wdata,
  input [1:0] raddr,
  output [7:0] rdata
);
  assign rdata = 8'd0;
endmodule
`,
    answer: `module desk_regs (
  input clk,
  input rst,
  input wr,
  input [1:0] waddr,
  input [7:0] wdata,
  input [1:0] raddr,
  output [7:0] rdata
);
  reg [7:0] mem [0:3];
  integer i;
  initial for (i = 0; i < 4; i = i + 1) mem[i] = 8'd0;
  assign rdata = mem[raddr];
  always @(posedge clk) begin
    if (wr && !rst) mem[waddr] <= wdata;
  end
endmodule
`,
    check: regs,
  },
  {
    id: "desk-cache",
    stage: "Chip",
    title: "Remember the tag",
    coach: "Four lines. addr[1:0] is the index. addr[5:2] is the tag. A write fills that line and marks it valid. A later read hits only when the valid bit is set and the tag matches. A different tag at the same index is a miss. Another index must not evict the first line.",
    top: "desk_cache",
    probes: ["we", "addr", "din", "hit", "dout"],
    starter: `module desk_cache (
  input clk,
  input rst,
  input we,
  input [5:0] addr,
  input [7:0] din,
  output hit,
  output [7:0] dout
);
  assign hit = 1'b0;
  assign dout = 8'd0;
endmodule
`,
    answer: `module desk_cache (
  input clk,
  input rst,
  input we,
  input [5:0] addr,
  input [7:0] din,
  output hit,
  output [7:0] dout
);
  reg [3:0] tag0, tag1, tag2, tag3;
  reg [7:0] data0, data1, data2, data3;
  reg v0, v1, v2, v3;
  wire [1:0] index = addr[1:0];
  wire [3:0] look = addr[5:2];
  assign hit =
    (index == 2'd0 && v0 && tag0 == look) ||
    (index == 2'd1 && v1 && tag1 == look) ||
    (index == 2'd2 && v2 && tag2 == look) ||
    (index == 2'd3 && v3 && tag3 == look);
  assign dout =
    (index == 2'd0) ? data0 :
    (index == 2'd1) ? data1 :
    (index == 2'd2) ? data2 : data3;
  always @(posedge clk) begin
    if (rst) begin
      v0 <= 1'b0; v1 <= 1'b0; v2 <= 1'b0; v3 <= 1'b0;
    end else if (we && index == 2'd0) begin
      tag0 <= look; data0 <= din; v0 <= 1'b1;
    end else if (we && index == 2'd1) begin
      tag1 <= look; data1 <= din; v1 <= 1'b1;
    end else if (we && index == 2'd2) begin
      tag2 <= look; data2 <= din; v2 <= 1'b1;
    end else if (we && index == 2'd3) begin
      tag3 <= look; data3 <= din; v3 <= 1'b1;
    end
  end
endmodule
`,
    check: cache,
  },
  {
    id: "desk-cpu",
    stage: "Chip",
    title: "Two clocks to the answer",
    coach: "A two-stage pipe. issue with op=0 adds a and b. op=1 ANDs them. The result and out_valid appear two clocks later, not one. stall freezes both stages. This is the small pipeline a desk will ask you to draw, then type.",
    top: "desk_cpu",
    probes: ["issue", "stall", "op", "a", "b", "out_valid", "y"],
    starter: `module desk_cpu (
  input clk,
  input rst,
  input stall,
  input issue,
  input op,
  input [7:0] a,
  input [7:0] b,
  output reg out_valid,
  output reg [7:0] y
);
  always @(posedge clk) begin
    if (rst) begin
      out_valid <= 1'b0;
      y <= 8'd0;
    end else begin
      out_valid <= issue;
      y <= a + b;
    end
  end
endmodule
`,
    answer: `module desk_cpu (
  input clk,
  input rst,
  input stall,
  input issue,
  input op,
  input [7:0] a,
  input [7:0] b,
  output reg out_valid,
  output reg [7:0] y
);
  reg v1;
  reg op1;
  reg [7:0] a1;
  reg [7:0] b1;
  always @(posedge clk) begin
    if (rst) begin
      v1 <= 1'b0;
      op1 <= 1'b0;
      a1 <= 8'd0;
      b1 <= 8'd0;
      out_valid <= 1'b0;
      y <= 8'd0;
    end else if (!stall) begin
      v1 <= issue;
      op1 <= op;
      a1 <= a;
      b1 <= b;
      out_valid <= v1;
      if (op1) y <= a1 & b1;
      else y <= a1 + b1;
    end
  end
endmodule
`,
    check: cpu,
  },
];

export function deskById(id: string): DeskStop {
  return DESK.find((p) => p.id === id) ?? DESK[0]!;
}

export function deskExample(stop: DeskStop): Example {
  return {
    id: stop.id,
    name: stop.title,
    blurb: stop.coach,
    top: stop.top,
    source: stop.starter,
    probes: stop.probes,
    drivers: [],
    runCycles: 0,
    die: { blocks: [], links: [] },
    memViews: [],
  };
}

export function runDesk(stop: DeskStop, source: string): DeskNote {
  try {
    const sim = Simulator.fromSource(source, stop.top);
    return stop.check(sim);
  } catch (e) {
    return { ok: false, note: e instanceof Error ? e.message : String(e) };
  }
}
