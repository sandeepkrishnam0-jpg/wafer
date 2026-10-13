#!/usr/bin/env node
/** Write kid-level explanations for every Learn, CMOS, tape-out, lab, and handbook page. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { HANDBOOK } from "../../src/lib/handbook.ts";
import { plainArticle, plainFromSource, plainTeach } from "../../src/lib/learn/plain.ts";
import { EXAMPLES } from "../../src/lib/soc/examples.ts";
import { TAPEOUT } from "../../src/lib/soc/tapeout-catalog.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = join(root, "learn/plain");
mkdirSync(outDir, { recursive: true });

function section(title, teach, code) {
  return [
    `## ${title}`,
    "",
    "### Where this lives",
    "",
    teach.where,
    "",
    "### Why you are doing this",
    "",
    teach.why,
    "",
    "### The math",
    "",
    teach.math,
    "",
    "### Inputs",
    "",
    teach.inputs,
    "",
    "### Outputs",
    "",
    teach.outputs,
    "",
    "### How to solve it",
    "",
    teach.how,
    "",
    "### How the solution works",
    "",
    teach.solution,
    "",
    "### Solution code",
    "",
    "```verilog",
    code.trimEnd(),
    "```",
    "",
  ].join("\n");
}

const learnDir = join(root, "src/lib/learn");
const meta = JSON.parse(readFileSync(join(learnDir, "catalog-meta.json"), "utf8"));
let learnCount = 0;
for (let level = 1; level <= 10; level++) {
  const id = `L${String(level).padStart(2, "0")}`;
  const pack = JSON.parse(readFileSync(join(learnDir, `${id}.json`), "utf8"));
  const rows = meta.problems.filter((p) => p.level === level);
  let md = `# ${id} — plain-language solutions\n\n`;
  md += `Read this if the stub does not make sense yet. Each problem says where it lives in a chip, why it exists, the math, what the inputs and outputs mean, and how the solution code works. The same words are on the Learn page in the app.\n\n`;
  for (const row of rows) {
    const body = pack[row.id];
    const teach = plainTeach({ ...row, ...body });
    md += section(`${row.id} — ${row.title}`, teach, body.golden);
    learnCount++;
  }
  writeFileSync(join(outDir, `${id}.md`), md);
}

const cmosMeta = JSON.parse(readFileSync(join(learnDir, "cmos-meta.json"), "utf8"));
const cmosPack = JSON.parse(readFileSync(join(learnDir, "cmos.json"), "utf8"));
let cmos = `# CMOS track — plain-language solutions\n\nThese are original problems for the Weste & Harris 4th-edition outline. They are not the book's exercises.\n\n`;
for (const row of cmosMeta.problems) {
  const body = cmosPack[row.id];
  cmos += section(`${row.id} — ${row.title}`, plainTeach({ ...row, ...body }), body.golden);
}
writeFileSync(join(outDir, "cmos.md"), cmos);

let tape = `# Tape-out projects — plain-language notes\n\n`;
for (const p of TAPEOUT) {
  const teach = plainFromSource({
    id: p.id,
    title: p.title,
    i: p.i,
    o: p.o,
    rel: p.rel,
    why: p.why,
    clk: p.clk,
    fail: p.fail,
    source: p.source,
    seq: p.kind === "seq",
  });
  tape += section(`${p.id} — ${p.title}`, teach, p.source);
}
writeFileSync(join(outDir, "tapeout.md"), tape);

let labs = `# Lab demos — plain-language notes\n\n`;
for (const ex of EXAMPLES) {
  const teach = plainFromSource({
    id: ex.id,
    title: ex.name,
    i: ex.contract?.i ?? "",
    o: ex.contract?.o ?? "",
    rel: ex.contract?.rel || ex.blurb,
    why: ex.why ?? ex.blurb,
    clk: ex.clkNote ?? "",
    fail: ex.fail ?? "",
    top: ex.top,
    source: ex.source,
  });
  labs += section(`${ex.id} — ${ex.name}`, teach, ex.source);
}
writeFileSync(join(outDir, "labs.md"), labs);

let book = `# Handbook — plain-language bug stories\n\n`;
book += `Each page is something that goes wrong while designing a chip, told simply: what you notice, why it happens, and what you change.\n\n`;
for (const a of HANDBOOK) {
  book += `## ${a.title}\n\n`;
  book += `Chapter: ${a.chapter}\n\n`;
  book += plainArticle(a);
  book += "\n\n";
}
writeFileSync(join(outDir, "handbook.md"), book);

const index = `# Plain language for every problem

If a stub, a tape-out block, a lab, or a handbook page does not make sense, start here. The same words are in the app.

| Folder | What |
|---|---|
| [L01.md](L01.md) … [L10.md](L10.md) | ${learnCount} Learn problems and their solutions |
| [cmos.md](cmos.md) | ${cmosMeta.problems.length} CMOS 4e code problems and solutions |
| [tapeout.md](tapeout.md) | ${TAPEOUT.length} tape-out projects |
| [labs.md](labs.md) | PicoSoC, Wishbone, UART, ALU, blinker |
| [handbook.md](handbook.md) | ${HANDBOOK.length} bug stories (symptom, cause, fix) |

Each circuit page has: where it lives, why you are building it, the math (bits, add, flops, state), every input, every output, how to solve it, and a line-by-line reading of the solution.
`;
writeFileSync(join(outDir, "README.md"), index);
console.log(`plain: learn ${learnCount}, cmos ${cmosMeta.problems.length}, tape ${TAPEOUT.length}, labs ${EXAMPLES.length}, book ${HANDBOOK.length}`);
