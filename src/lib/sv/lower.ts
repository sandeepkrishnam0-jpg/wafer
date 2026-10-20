import { VerilogError } from "../verilog/ast.ts";

/** Teaching subset only. logic / always_ff / always_comb / a simple enum become Verilog-2001. */

export type Lowered = {
  source: string;
  notes: string[];
};

const BANNED = ["interface", "modport", "package", "import", "assert", "property", "sequence", "covergroup", "class", "program", "bind"];

type Region = { keep: boolean; text: string };

function regions(src: string): Region[] {
  const out: Region[] = [];
  let i = 0;
  let buf = "";
  const flush = (keep: boolean, text: string) => {
    if (text) out.push({ keep, text });
  };
  while (i < src.length) {
    if (src.startsWith("//", i)) {
      flush(false, buf);
      buf = "";
      const eol = src.indexOf("\n", i);
      const end = eol === -1 ? src.length : eol + 1;
      flush(true, src.slice(i, end));
      i = end;
      continue;
    }
    if (src.startsWith("/*", i)) {
      flush(false, buf);
      buf = "";
      const end = src.indexOf("*/", i + 2);
      const to = end === -1 ? src.length : end + 2;
      flush(true, src.slice(i, to));
      i = to;
      continue;
    }
    if (src[i] === '"') {
      flush(false, buf);
      buf = "";
      let j = i + 1;
      while (j < src.length && src[j] !== '"') j += src[j] === "\\" ? 2 : 1;
      flush(true, src.slice(i, Math.min(src.length, j + 1)));
      i = Math.min(src.length, j + 1);
      continue;
    }
    buf += src[i];
    i++;
  }
  flush(false, buf);
  return out;
}

function joinCode(parts: Region[]): string {
  return parts.filter((p) => !p.keep).map((p) => p.text).join("\n");
}

export function lowerSystemVerilog(src: string): Lowered {
  const notes: string[] = [];
  const parts = regions(src);
  const bare = joinCode(parts);
  for (const word of BANNED) {
    if (new RegExp(`\\b${word}\\b`).test(bare)) {
      throw new VerilogError(
        `'${word}' is SystemVerilog this queue does not run. Path runs logic, always_ff, always_comb, and a one-line enum. Interfaces and assertions stay in the handbook.`,
        { line: 1, col: 1 },
      );
    }
  }

  const types: { name: string; width: string }[] = [];
  for (const part of parts) {
    if (part.keep) continue;
    part.text = part.text.replace(
      /typedef\s+enum\s+(?:logic\s*)?(\[[^\]]+\])?\s*\{([^}]+)\}\s*([A-Za-z_][A-Za-z0-9_$]*)\s*;/g,
      (_m, range: string | undefined, body: string, name: string) => {
        const width = range ?? "[31:0]";
        types.push({ name, width });
        const members = body.split(",").map((s) => s.trim()).filter(Boolean);
        const lines = members.map((member, index) => {
          const mm = member.match(/^([A-Za-z_][A-Za-z0-9_$]*)\s*(?:=\s*(.+))?$/);
          if (!mm) return `localparam BAD = 0;`;
          return `localparam ${mm[1]} = ${mm[2]?.trim() ?? String(index)};`;
        });
        notes.push(`enum ${name} became localparam names`);
        return lines.join("\n");
      },
    );
    for (const t of types) {
      const re = new RegExp(`\\b${t.name}\\s+([A-Za-z_][A-Za-z0-9_$]*)\\s*;`, "g");
      part.text = part.text.replace(re, (_m, id: string) => {
        notes.push(`${t.name} ${id} became reg ${t.width} ${id}`);
        return `reg ${t.width} ${id};`;
      });
    }
    if (/\balways_ff\b/.test(part.text)) notes.push("always_ff became always @(posedge …)");
    if (/\balways_comb\b/.test(part.text)) notes.push("always_comb became always @(*)");
    if (/\balways_latch\b/.test(part.text)) notes.push("always_latch became always @(*) — a latch is usually a bug");
    part.text = part.text
      .replace(/\balways_ff\b/g, "always")
      .replace(/\balways_comb\b/g, "always @(*)")
      .replace(/\balways_latch\b/g, "always @(*)")
      .replace(/\bunique\s+(?=case\b)/g, "")
      .replace(/\bpriority\s+(?=case\b)/g, "");
  }

  const assigned = new Set<string>();
  const tgt = /(?:^|begin|else|;|\)|\bend\b)\s*([A-Za-z_][A-Za-z0-9_$]*)\s*(?:<=|=(?![=>]))/g;
  for (const part of parts) {
    if (part.keep) continue;
    tgt.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = tgt.exec(part.text))) assigned.add(m[1]!);
  }

  for (const part of parts) {
    if (part.keep) continue;
    part.text = part.text.replace(
      /\b(logic|bit)\b(\s*(?:\[[^\]]+\])?\s*)([A-Za-z_][A-Za-z0-9_$]*)/g,
      (_m, _kw: string, gap: string, name: string) => {
        const kind = assigned.has(name) ? "reg" : "wire";
        notes.push(`${name}: logic became ${kind}`);
        return `${kind}${gap}${name}`;
      },
    );
  }

  const seen = new Set<string>();
  return {
    source: parts.map((p) => p.text).join(""),
    notes: notes.filter((n) => (seen.has(n) ? false : (seen.add(n), true))),
  };
}
