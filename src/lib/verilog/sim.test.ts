import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseVerilog } from "./parser.ts";
import { Simulator } from "./engine.ts";
import { EXAMPLES } from "../soc/examples.ts";
import { highlightVerilog } from "./highlight.ts";

function boot(src: string, top?: string): Simulator {
  const sim = Simulator.fromSource(src, top);
  sim.resetHarness();
  return sim;
}

describe("parser", () => {
  it("parses a module with ANSI ports", () => {
    const mods = parseVerilog(`
      module m (input clk, input rst, output reg [7:0] q);
        always @(posedge clk) q <= q + 8'd1;
      endmodule
    `);
    assert.equal(mods[0]?.name, "m");
    assert.equal(mods[0]?.ports.length, 3);
  });

  it("parses every bundled example", () => {
    for (const ex of EXAMPLES) {
      const mods = parseVerilog(ex.source);
      assert.ok(mods.some((m) => m.name === ex.top), ex.id);
    }
  });
});

describe("blink", () => {
  const src = EXAMPLES.find((e) => e.id === "blink")!.source;
  it("counts on the LED bus after reset", () => {
    const sim = boot(src, "blink");
    sim.setProbes(["led", "clk", "rst"]);
    sim.runCycles(8);
    const led = sim.peek("led")!.toInt();
    assert.ok(led !== null);
    assert.ok((led as number) >= 4, `led=${led}`);
  });
});

describe("alu", () => {
  const src = EXAMPLES.find((e) => e.id === "alu")!.source;
  it("adds and flags zero", () => {
    const sim = boot(src, "alu");
    sim.poke("a", 0x12);
    sim.poke("b", 0x34);
    sim.poke("op", 0);
    assert.equal(sim.peek("y")!.toInt(), 0x46);
    assert.equal(sim.peek("z")!.toInt(), 0);
    sim.poke("a", 0);
    sim.poke("b", 0);
    assert.equal(sim.peek("y")!.toInt(), 0);
    assert.equal(sim.peek("z")!.toInt(), 1);
    sim.poke("op", 2);
    sim.poke("a", 0xf0);
    sim.poke("b", 0x0f);
    assert.equal(sim.peek("y")!.toInt(), 0);
  });
});

describe("picocore", () => {
  const src = EXAMPLES.find((e) => e.id === "picocore")!.source;
  it("prints HELLO over UART and writes GPIO", () => {
    const sim = boot(src, "picocore");
    sim.setProbes(["pc_vis", "gpio_out", "uart_stb", "uart_char"]);
    sim.runCycles(28);
    assert.equal(sim.uart.replace(/\n$/, ""), "HELLO");
    const gpio = sim.peek("gpio_out")!.toInt();
    assert.ok(gpio !== null && gpio > 0, `gpio=${gpio}`);
  });
});

describe("wishbone soc", () => {
  const src = EXAMPLES.find((e) => e.id === "soc")!.source;
  it("master writes the GPIO slave", () => {
    const sim = boot(src, "soc");
    sim.runCycles(10);
    const g = sim.peek("gpio")!.toInt();
    assert.ok(g !== null && g > 0, `gpio=${g}`);
  });
});

describe("uart tx", () => {
  const src = EXAMPLES.find((e) => e.id === "uart")!.source;
  it("drops tx for the start bit", () => {
    const sim = boot(src, "uart_tx");
    sim.poke("data", 0x41);
    sim.poke("start", 0);
    sim.runCycles(3);
    sim.poke("start", 1);
    sim.stepCycle();
    sim.poke("start", 0);
    const busy = sim.peek("busy")!.toInt();
    const tx = sim.peek("tx")!.toInt();
    assert.equal(busy, 1);
    assert.equal(tx, 0);
  });
});

describe("highlighter", () => {
  it("escapes HTML so editor overlay cannot execute markup", () => {
    const html = highlightVerilog('<img src=x onerror=alert(1)> module m; endmodule');
    assert.equal(html.includes("<img"), false);
    assert.ok(html.includes("&lt;"));
    assert.ok(html.includes("&gt;"));
    assert.ok(html.includes('<span class="tok-kw">module</span>'));
  });
});

describe("repeat cap", () => {
  it("aborts a huge repeat instead of hanging", () => {
    const sim = boot(`
      module m;
        integer n;
        initial begin
          n = 0;
          repeat (200000) n = n + 1;
        end
      endmodule
    `, "m");
    const snap = sim.snapshot();
    assert.ok(snap.errors.some((e) => e.includes("repeat iteration limit")), String(snap.errors));
    assert.equal(sim.peek("n")!.toInt(), 100000);
  });
});
