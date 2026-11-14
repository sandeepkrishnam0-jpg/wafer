/** Kid-level explanation of a Learn / tape-out / lab problem. Original teaching text. */

export type PlainPort = { name: string; dir: string; width: number };

export type PlainInput = {
  id: string;
  title: string;
  level: number;
  i: string;
  o: string;
  rel: string;
  why: string;
  clk: string;
  fail: string;
  top?: string;
  ports: PlainPort[];
  seq: boolean;
  golden: string;
};

export type PlainTeach = {
  where: string;
  why: string;
  math: string;
  inputs: string;
  outputs: string;
  how: string;
  solution: string;
};

const LEVEL_WHERE: Record<number, string> = {
  1: "You are at the bottom of a chip, where a wire is only yes or no. Gates like this sit inside every adder, decoder, and if-statement.",
  2: "You are in the calculator of the chip. CPUs, graphics chips, and phones all add and compare numbers made of bits.",
  3: "You are next to the clock. Almost every bit a chip remembers lives in a flip-flop: a one-page notebook that writes only on a tick.",
  4: "You are in the controller. The datapath does the math. This state machine decides which step comes next, like squares on a board game.",
  5: "You are in a tiny memory. A real chip uses a big SRAM block. This is the same idea with a few mailboxes you can see.",
  6: "You are on a pin that talks to the outside one bit at a time. UART is a serial port, SPI is a clocked serial bus, and PWM is a pulse whose width carries the value. The chip is faster than the wire, so it sends bits in a row.",
  7: "You are inside a tiny CPU. Every processor does three jobs: where am I in the program, what does this instruction mean, and do the math.",
  8: "You are on the bus, the hallway between blocks. The address is the room number. Write-enable says whether you may change what is in the room.",
  9: "You are in an AI accelerator. The core trick is a multiply-accumulate: new total = old total + activation × weight.",
  10: "You are in a bigger tile: a width knob (parameter), a RISC-V-style ALU, or a cache check. Same ideas as before, now with a size.",
};

const CMOS_WHERE: Record<number, string> = {
  1: "You are inside one CMOS gate. A pMOS switch sits on the top and an nMOS switch sits on the bottom. Together they make a strong 0 or a strong 1.",
  5: "You are in the power section. The clock still ticks. An enable decides whether the math block does work this cycle. Do not combine the clock with the enable using an AND gate. That makes a broken, skinny clock pulse.",
  9: "You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.",
  10: "You are on a clock edge. This is the notebook that keeps one bit until the next tick.",
  11: "You are in the datapath: the part that adds, compares, and shifts numbers.",
  12: "You are in a small memory. A ROM is a printed table. A RAM is mailboxes you can rewrite. A register file is the CPU's handful of named boxes.",
  13: "You are in a MAC, the heart of a neural-net chip. It multiplies two numbers and adds them to a running total.",
  15: "You are in the test logic. Scan and parity let the factory check the chip after it is built, without a microscope.",
};

const LAB_WHERE: Record<string, string> = {
  picocore: "This is a whole tiny computer on one screen: program counter, register file, data memory, a serial port (UART), and general-purpose pins (GPIO).",
  soc: "A master block and a GPIO slave share a Wishbone-style hallway. The master writes. The slave holds the pin values.",
  uart: "A serial transmitter. It turns one byte into a row of bits on a single wire: start bit, data, stop bit.",
  alu: "The calculator inside a CPU. A 3-bit opcode picks add, subtract, AND, OR, XOR, NOT, or a shift.",
  blink: "A counter tied to lights. Every clock tick the number goes up by 1, and the LEDs show those bits.",
};

function whereOf(p: PlainInput): string {
  if (LAB_WHERE[p.id]) return LAB_WHERE[p.id];
  if (p.id.startsWith("P")) {
    return "This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.";
  }
  if (p.id.startsWith("C")) {
    const ch = Number(p.id.slice(1, 3));
    return CMOS_WHERE[ch] ?? "You are in the digital view of a CMOS chip: 0 and 1, not transistor voltages.";
  }
  return LEVEL_WHERE[p.level] ?? LEVEL_WHERE[1];
}

function rangeOf(width: number): string {
  if (width <= 1) return "one bit, so it is only 0 or 1";
  if (width >= 20) return `${width} bits, a whole number from 0 up to 2^${width} − 1`;
  return `${width} bits, a whole number from 0 to ${2 ** width - 1}`;
}

function nameStory(name: string, dir: string): string {
  const n = name.toLowerCase();
  if (n === "clk" || n === "clock") return "the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1";
  if (n === "rst" || n === "reset") return "reset, the eraser. 1 means clear the memory (usually back to 0)";
  if (n === "rst_n" || n === "resetn" || n === "rstn") return "reset, active-low. 0 means erase. 1 means run";
  if (n === "en" || n === "enable" || n.endsWith("_en")) return "an enable. The clock still ticks. This bit says whether the stored value may change";
  if (n === "we" || n === "wen" || n === "wr") return "write enable. 1 means store the data. 0 means leave the mailbox alone";
  if (n.includes("addr")) return "an address, the mailbox number";
  if (n === "din" || n === "d" || n === "data" || n === "wdata" || n === "wd") return "the data coming in, the value you might store or compute on";
  if (n === "dout" || n === "rdata" || n === "q" || n === "y") {
    return dir === "output" ? "the result this block must show" : "a data input";
  }
  if (dir === "output") return "an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails";
  return "an input. The tester changes it. You only read it";
}

function portLines(ports: PlainPort[], dir: string, header: string): string {
  const rows = ports.filter((p) => p.dir === dir);
  if (!rows.length) return header ? `The header says: ${header}. This block has no ${dir} ports.` : `No ${dir} ports.`;
  const lines = rows.map((p) => `${p.name} — ${nameStory(p.name, p.dir)}. It is ${rangeOf(p.width)}.`);
  const head = header ? `The header says: ${header}.` : "";
  return [head, ...lines].filter(Boolean).join("\n");
}

function codeOnly(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ");
}

function mathOf(p: PlainInput, body: string): string {
  const code = codeOnly(body);
  const lines = [
    `The relation you must make true (engineers write it as REL): ${p.rel || "(see the code)"}`,
    p.seq
      ? "Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle."
      : "Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].",
    "Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.",
  ];
  const ops = code.replace(/@\s*\(\s*\*\s*\)/g, " ").replace(/\{[^{}]*\{/g, " ");
  if (/\+/.test(ops)) {
    lines.push("Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.");
  }
  if (/(?:^|[^<>-])-(?!=)/.test(code)) {
    lines.push("Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.");
  }
  if (/\*/.test(ops)) {
    lines.push("Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.");
  }
  if (/mem\s*\[|reg\s+\[[^\]]+\]\s+\w+\s+\[/.test(code)) {
    lines.push("Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].");
  }
  if (/case\s*\(/.test(code) && /\b(st|state|nx|ns)\b/.test(code)) {
    lines.push("State-machine model: state[n+1] = δ(state[n], inputs). Moore: the output depends only on the square you are standing on. Mealy: the input can turn the lamp on in the same tick, output = λ(state, inputs).");
  }
  if (/==/.test(code)) {
    lines.push("Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.");
  }
  if (/<<|>>/.test(code)) {
    lines.push("Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.");
  }
  if (/[&|^~]/.test(code)) {
    lines.push("Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.");
  }
  return lines.join("\n\n");
}

function howTo(p: PlainInput): string {
  const clock = p.seq
    ? "This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous)."
    : "This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.";
  const name = p.top ? `Keep the module name ${p.top}. The checker looks up that exact name.` : "Keep the module name that is already in the stub.";
  return [
    name,
    clock,
    `Make this true for every input, not just the three sample rows: ${p.rel || "the relation in the header"}.`,
    "Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.",
    "If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.",
  ].join("\n\n");
}

function exprNotes(expr: string): string {
  const notes: string[] = [];
  if (/(^|[^&])&([^&]|$)/.test(expr)) notes.push("& means AND: 1 only when both sides are 1");
  if (/(^|[^|])\|([^|]|$)/.test(expr)) notes.push("| means OR: 1 when either side is 1");
  if (expr.includes("^")) notes.push("^ means XOR: 1 when the bits are different");
  if (expr.includes("~")) notes.push("~ flips every bit");
  if (expr.includes("&&")) notes.push("&& is AND of true/false conditions");
  if (expr.includes("||")) notes.push("|| is OR of true/false conditions");
  if (expr.includes("+")) notes.push("+ is binary addition");
  if (/-/.test(expr) && !expr.includes("->")) notes.push("− is subtraction");
  if (expr.includes("*")) notes.push("* is multiplication");
  if (expr.includes("?")) notes.push("cond ? yes : no is a tiny if");
  if (expr.includes("<<")) notes.push("<< shifts left (multiply by 2 per place)");
  if (expr.includes(">>>")) notes.push(">>> shifts right and keeps the sign bit");
  else if (expr.includes(">>")) notes.push(">> shifts right (divide by 2 per place)");
  if (expr.includes("{")) notes.push("{ } glues bits into one bundle; the left name is the high bits");
  if (expr.includes("==")) notes.push("== is “are these numbers equal?” and the result is 1 or 0");
  return notes.length ? ` ${notes.join(". ")}.` : "";
}

function explainLine(line: string): string | null {
  const s = line.replace(/\/\/.*$/, "").trim();
  if (!s || s === "begin" || s === "end" || s === "endcase" || s === ");") return null;
  if (/^module\b/.test(s) || /^endmodule/.test(s)) return null;

  if (/^localparam\b/.test(s) || /^parameter\b/.test(s)) {
    return `${s} — a named constant, like writing “S0 means 0” on the board so the states have names.`;
  }
  if (/^reg\b/.test(s) || /^wire\b/.test(s) || /^integer\b/.test(s)) {
    if (/\[\s*\d+\s*:\s*\d+\s*\]\s+\w+\s*\[/.test(s)) {
      return `${s} — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.`;
    }
    if (/^reg\b/.test(s)) return `${s} — storage. A reg keeps its value until a later line writes it.`;
    if (/^integer\b/.test(s)) return `${s} — a loop counter used at time 0 to clear memory. It is not a chip pin.`;
    return `${s} — a wire name for a value that is computed, not stored.`;
  }
  if (/^initial\b/.test(s)) {
    return "initial — this runs once at the start of simulation to fill memory with 0. A real chip does not run “initial”. Reset or a ROM case is what silicon actually uses.";
  }
  if (/^for\s*\(/.test(s)) return `${s} — a loop that walks every mailbox once.`;
  if (/always\s+@\s*\(\s*posedge\s+(\w+)\s+or\s+posedge\s+(\w+)/.test(s)) {
    return `${s} — run this block when the clock rises or when reset rises. Reset does not wait for the clock. That is an asynchronous reset.`;
  }
  if (/always\s+@\s*\(\s*posedge\s+(\w+)\s*\)/.test(s)) {
    const clk = s.match(/posedge\s+(\w+)/)?.[1] ?? "clk";
    return `always @(posedge ${clk}) — on each rising edge of ${clk} (0 becomes 1), do the writes below. This is the only moment stored bits change.`;
  }
  if (/always\s+@\s*\(\s*negedge/.test(s)) {
    return `${s} — same idea, but the write happens when the clock falls from 1 to 0.`;
  }
  if (/always\s+@\s*\(\s*\*/.test(s) || /always\s+@\s*\*/.test(s)) {
    return "always @(*) — recompute whenever any input you read changes. Use = here, not <=. This is still combinational: no memory.";
  }
  if (/^assign\b/.test(s)) {
    const m = s.match(/^assign\s+(.+?)\s*=\s*([\s\S]+);?$/);
    if (!m) return `${s} — continuous assignment: the left side is tied to the right side and follows it immediately.`;
    return `assign ${m[1].trim()} = ${m[2].replace(/;$/, "")}. The left side is not a notebook. It is recomputed whenever the right side changes.${exprNotes(m[2])}`;
  }
  if (/^if\s*\(/.test(s) && !/(<=|=)/.test(s.slice(s.indexOf(")")))) {
    return `${s} — a question. Only the matching branch runs.`;
  }
  if (/^else\s+if\s*\(/.test(s) && !/(<=|=)/.test(s.slice(s.lastIndexOf(")")))) {
    return `${s} — the next question, asked only if the earlier ifs were no.`;
  }
  if (/^else\b/.test(s) && !s.includes("<=") && !/=[^=]/.test(s)) {
    return "else — the leftover case, when every if above was no.";
  }
  if (/^case\b/.test(s) || /^casex\b/.test(s) || /^casez\b/.test(s)) {
    return `${s} — pick one branch by the value in the parentheses. Like a menu.`;
  }
  if (/^default\s*:/.test(s)) return `${s} — the branch for a value you did not list, so an illegal state cannot get stuck.`;
  const nba = s.match(/^(.+?)\s*<=\s*([\s\S]+);?$/);
  if (nba) {
    return `${nba[1].trim()} <= ${nba[2].replace(/;$/, "").trim()}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.${exprNotes(nba[2])}`;
  }
  const blk = s.match(/^(.+?)\s*=\s*([\s\S]+);?$/);
  if (blk && !s.startsWith("assign")) {
    return `${blk[1].trim()} = ${blk[2].replace(/;$/, "").trim()}. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.${exprNotes(blk[2])}`;
  }
  if (s.endsWith(":")) return null;
  return s;
}

function solutionOf(golden: string): string {
  const parts = golden.split(/\bmodule\s+/).slice(1);
  if (!parts.length) return "The solution file has no module to walk through.";
  const chunks: string[] = [];
  for (const part of parts) {
    const name = part.match(/^([A-Za-z_]\w*)/)?.[1] ?? "module";
    if (name === "tb") continue;
    const bodyMatch = part.match(/\)\s*;([\s\S]*?)\bendmodule\b/);
    const body = bodyMatch ? bodyMatch[1] : part;
    const lines = body
      .split("\n")
      .map((ln) => explainLine(ln))
      .filter((ln): ln is string => Boolean(ln));
    chunks.push(`Module ${name}, line by line:`, ...(lines.length ? lines : ["(The body is empty — the header itself is the whole idea.)"]));
  }
  if (!chunks.length) return "The solution is the module in the editor after you press Solution.";
  return chunks.join("\n\n");
}

export function plainTeach(p: PlainInput): PlainTeach {
  const body = p.golden || "";
  const inputs = portLines(p.ports, "input", p.i);
  const outputs = portLines(p.ports, "output", p.o);
  const inout = p.ports.filter((x) => x.dir === "inout");
  const ioExtra = inout.length
    ? `\n\nAlso inout: ${inout.map((x) => x.name).join(", ")}. An inout is a wire that sometimes drives and sometimes listens. It needs an output-enable, or two drivers fight.`
    : "";
  return {
    where: whereOf(p),
    why: [
      `You are building “${p.title}”.`,
      p.rel ? `The job, in one sentence: ${p.rel}` : "",
      p.why ? `Why this exists in a chip: ${p.why}` : "",
      p.clk ? `When the output may change: ${p.clk}` : "",
      p.fail ? `The mistake people make: ${p.fail}` : "",
    ]
      .filter(Boolean)
      .join("\n\n"),
    math: mathOf(p, body),
    inputs,
    outputs: outputs + ioExtra,
    how: howTo(p),
    solution: solutionOf(body),
  };
}

export function plainFromSource(opts: {
  id: string;
  title: string;
  level?: number;
  i?: string;
  o?: string;
  rel?: string;
  why?: string;
  clk?: string;
  fail?: string;
  top?: string;
  source: string;
  ports?: PlainPort[];
  seq?: boolean;
}): PlainTeach {
  const ports = opts.ports?.length ? opts.ports : portsFromText(opts.source);
  const seq = opts.seq ?? /posedge|negedge/.test(opts.source);
  return plainTeach({
    id: opts.id,
    title: opts.title,
    level: opts.level ?? 0,
    i: opts.i ?? "",
    o: opts.o ?? "",
    rel: opts.rel ?? "",
    why: opts.why ?? "",
    clk: opts.clk ?? "",
    fail: opts.fail ?? "",
    top: opts.top,
    ports,
    seq,
    golden: opts.source,
  });
}

function portsFromText(src: string): PlainPort[] {
  const ports: PlainPort[] = [];
  const re =
    /\b(input|output|inout)\s+(?:wire\s+|reg\s+)?(?:signed\s+)?(?:\[(\d+)\s*:\s*(\d+)\]\s+)?([A-Za-z_]\w*)/g;
  let m: RegExpExecArray | null;
  const header = src.split("endmodule")[0] ?? src;
  while ((m = re.exec(header))) {
    const msb = m[2] != null ? Number(m[2]) : 0;
    const lsb = m[3] != null ? Number(m[3]) : 0;
    const width = m[2] != null ? Math.abs(msb - lsb) + 1 : 1;
    ports.push({ name: m[4], dir: m[1], width });
  }
  return ports;
}

const CHAPTER_PICTURE: Record<string, string> = {
  "Getting started":
    "Before any code, say what goes in, what comes out, and the rule that connects them. That is like writing the rules of a game before you play.",
  "HDL lessons":
    "This is a language lesson. Verilog names wires and a clock. SystemVerilog adds stricter words that this browser lab does not run. The labs you already have stay as they are.",
  "RTL & simulation":
    "Verilog is a story about wires over time. A simulator is a fast film of that story. If the film and the real chip disagree, the words were ambiguous.",
  "Clock, reset, CDC":
    "The clock is the drumbeat. Reset is the eraser. Two drums that are not locked together will drop beats unless you hand the message across carefully.",
  "Timing & STA":
    "After gates are placed, electricity takes time to travel. If the answer arrives after the clock tick, the notebook writes the old number.",
  "Layout & signoff":
    "The metal drawing has rules, like not stacking two roads in the same place. DRC is the check of those rules. LVS checks that the drawing still matches the words.",
  "SoC, CPU, TPU":
    "Many blocks share one hallway. A CPU follows a list of instructions. A TPU mostly multiplies and adds.",
  "Bring-up":
    "The chip is real now. You poke pins and see if the lights match the film you already trusted.",
};

export function plainArticle(a: {
  title: string;
  chapter: string;
  symptom: string;
  cause: string;
  fix: string;
  body: string[];
}): string {
  const picture = CHAPTER_PICTURE[a.chapter] ?? "This page is a bug story: what you see, why it happens, and what to change.";
  const lead =
    a.chapter === "HDL lessons"
      ? `This page is “${a.title}”. It is a lesson: the words, a tiny example, and a lab that already shows the idea. That lab’s Verilog is unchanged.`
      : `This page is “${a.title}”. It is not a new puzzle to code. It is a “something went wrong” story.`;
  return [
    lead,
    picture,
    `What you notice: ${a.symptom}`,
    `Why it happens: ${a.cause}`,
    `What you change: ${a.fix}`,
    ...a.body.map((p) => `More detail: ${p}`),
  ].join("\n\n");
}
