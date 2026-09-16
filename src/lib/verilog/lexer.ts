import { VerilogError, type Loc } from "./ast.ts";

export type TokKind =
  | "id"
  | "sys"
  | "num"
  | "str"
  | "kw"
  | "op"
  | "eof";

export type Token = {
  kind: TokKind;
  value: string;
  loc: Loc;
  width?: number | null;
  num?: bigint;
  xz?: bigint;
};

const KEYWORDS = new Set([
  "module",
  "endmodule",
  "input",
  "output",
  "inout",
  "wire",
  "reg",
  "integer",
  "signed",
  "unsigned",
  "parameter",
  "localparam",
  "always",
  "initial",
  "assign",
  "begin",
  "end",
  "if",
  "else",
  "case",
  "casex",
  "casez",
  "endcase",
  "default",
  "for",
  "forever",
  "repeat",
  "while",
  "posedge",
  "negedge",
  "or",
  "and",
  "not",
]);

const TWO = [
  ">>>",
  "<<<",
  "===",
  "!==",
  "<<",
  ">>",
  "<=",
  ">=",
  "==",
  "!=",
  "&&",
  "||",
  "~&",
  "~|",
  "~^",
  "^~",
  "+:",
  "-:",
];

export class Lexer {
  src: string;
  i = 0;
  line = 1;
  col = 1;

  constructor(src: string) {
    this.src = src.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  }

  private loc(): Loc {
    return { line: this.line, col: this.col };
  }

  private peek(n = 0): string {
    return this.src[this.i + n] ?? "";
  }

  private bump(): string {
    const ch = this.src[this.i++] ?? "";
    if (ch === "\n") {
      this.line++;
      this.col = 1;
    } else {
      this.col++;
    }
    return ch;
  }

  private starts(s: string): boolean {
    return this.src.startsWith(s, this.i);
  }

  next(): Token {
    for (;;) {
      while (this.peek() && /[ \t\f\v]/.test(this.peek())) this.bump();
      if (!this.peek()) return { kind: "eof", value: "", loc: this.loc() };

      if (this.peek() === "\n") {
        this.bump();
        continue;
      }

      if (this.starts("//")) {
        while (this.peek() && this.peek() !== "\n") this.bump();
        continue;
      }
      if (this.starts("/*")) {
        const loc = this.loc();
        this.bump();
        this.bump();
        while (this.peek() && !this.starts("*/")) this.bump();
        if (!this.peek()) throw new VerilogError("unterminated comment", loc);
        this.bump();
        this.bump();
        continue;
      }

      // compiler directives — skip the line
      if (this.peek() === "`") {
        while (this.peek() && this.peek() !== "\n") this.bump();
        continue;
      }

      const loc = this.loc();
      const ch = this.peek();

      if (ch === '"') {
        this.bump();
        let s = "";
        while (this.peek() && this.peek() !== '"' && this.peek() !== "\n") {
          if (this.peek() === "\\") {
            this.bump();
            const e = this.bump();
            const map: Record<string, string> = { n: "\n", t: "\t", "\\": "\\", '"': '"' };
            s += map[e] ?? e;
          } else s += this.bump();
        }
        if (this.peek() !== '"') throw new VerilogError("unterminated string", loc);
        this.bump();
        return { kind: "str", value: s, loc };
      }

      if (ch === "$" && /[A-Za-z_]/.test(this.peek(1))) {
        this.bump();
        let id = "";
        while (/[A-Za-z0-9_$]/.test(this.peek())) id += this.bump();
        return { kind: "sys", value: id, loc };
      }

      // sized / unsized based numbers: 8'hFF, 'b1010, 16'd10
      if (this.isNumberStart()) {
        return this.lexNumber(loc);
      }

      if (/[A-Za-z_]/.test(ch)) {
        let id = "";
        while (/[A-Za-z0-9_$]/.test(this.peek())) id += this.bump();
        if (KEYWORDS.has(id)) return { kind: "kw", value: id, loc };
        return { kind: "id", value: id, loc };
      }

      for (const op of TWO) {
        if (this.starts(op)) {
          for (let k = 0; k < op.length; k++) this.bump();
          return { kind: "op", value: op, loc };
        }
      }

      this.bump();
      return { kind: "op", value: ch, loc };
    }
  }

  tokenize(): Token[] {
    const out: Token[] = [];
    for (;;) {
      const t = this.next();
      out.push(t);
      if (t.kind === "eof") break;
    }
    return out;
  }

  private isNumberStart(): boolean {
    const ch = this.peek();
    if (ch >= "0" && ch <= "9") return true;
    if (ch === "'" && /[sShHbBdDoO01xXzZ]/.test(this.peek(1))) return true;
    return false;
  }

  private lexNumber(loc: Loc): Token {
    let width: number | null = null;
    if (this.peek() >= "0" && this.peek() <= "9") {
      let digits = "";
      while (/[0-9_]/.test(this.peek())) {
        const c = this.bump();
        if (c !== "_") digits += c;
      }
      if (this.peek() === "'") {
        width = parseInt(digits, 10);
      } else {
        const n = BigInt(digits || "0");
        return { kind: "num", value: digits, loc, width: null, num: n, xz: 0n };
      }
    }

    if (this.peek() !== "'") {
      throw new VerilogError("expected base after width", loc);
    }
    this.bump();
    if (this.peek() === "s" || this.peek() === "S") this.bump();
    const baseCh = this.peek().toLowerCase();
    let base = 10;
    let alphabet = /[0-9_xXzZ]/;
    if (baseCh === "h") {
      base = 16;
      alphabet = /[0-9a-fA-FxXzZ_]/;
      this.bump();
    } else if (baseCh === "b") {
      base = 2;
      alphabet = /[01_xXzZ]/;
      this.bump();
    } else if (baseCh === "o") {
      base = 8;
      alphabet = /[0-7_xXzZ]/;
      this.bump();
    } else if (baseCh === "d") {
      base = 10;
      alphabet = /[0-9_xXzZ]/;
      this.bump();
    } else if (width === null && /[01xXzZ]/.test(this.peek())) {
      // '0 '1 'x 'z
      base = 2;
    } else {
      throw new VerilogError("unknown number base", loc);
    }

    let raw = "";
    while (alphabet.test(this.peek())) {
      const c = this.bump();
      if (c !== "_") raw += c;
    }
    if (!raw) throw new VerilogError("expected digits after base", loc);

    const w = width ?? 32;
    let value = 0n;
    let xz = 0n;
    const bitsPer = base === 16 ? 4 : base === 8 ? 3 : base === 2 ? 1 : 0;
    if (base === 10) {
      if (/[xXzZ]/.test(raw)) {
        xz = (1n << BigInt(w)) - 1n;
      } else {
        value = BigInt(raw);
      }
    } else {
      for (const ch of raw) {
        const cl = ch.toLowerCase();
        value <<= BigInt(bitsPer);
        xz <<= BigInt(bitsPer);
        if (cl === "x" || cl === "z") {
          xz |= (1n << BigInt(bitsPer)) - 1n;
        } else {
          value |= BigInt(parseInt(cl, base));
        }
      }
    }
    const mask = (1n << BigInt(w)) - 1n;
    return {
      kind: "num",
      value: raw,
      loc,
      width,
      num: value & mask,
      xz: xz & mask,
    };
  }
}
