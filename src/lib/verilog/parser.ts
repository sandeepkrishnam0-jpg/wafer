import {
  VerilogError,
  type Conn,
  type Expr,
  type Item,
  type LValue,
  type Loc,
  type Module,
  type Param,
  type Port,
  type Range,
  type Sens,
  type Stmt,
} from "./ast.ts";
import { Lexer, type Token } from "./lexer.ts";

const PREC: Record<string, number> = {
  "||": 1,
  "&&": 2,
  "|": 3,
  "^": 4,
  "~^": 4,
  "^~": 4,
  "&": 5,
  "==": 6,
  "!=": 6,
  "===": 6,
  "!==": 6,
  "<": 7,
  ">": 7,
  "<=": 7,
  ">=": 7,
  "<<": 8,
  ">>": 8,
  "<<<": 8,
  ">>>": 8,
  "+": 9,
  "-": 9,
  "*": 10,
  "/": 10,
  "%": 10,
};

export class Parser {
  private toks: Token[];
  private i = 0;

  constructor(src: string) {
    this.toks = new Lexer(src).tokenize();
  }

  parse(): Module[] {
    const mods: Module[] = [];
    while (!this.check("eof")) {
      mods.push(this.parseModule());
    }
    if (!mods.length) throw new VerilogError("no modules found", { line: 1, col: 1 });
    return mods;
  }

  private peek(): Token {
    return this.toks[this.i] ?? this.toks[this.toks.length - 1]!;
  }

  private loc(): Loc {
    return this.peek().loc;
  }

  private check(kind: Token["kind"], value?: string): boolean {
    const t = this.peek();
    if (t.kind !== kind) return false;
    if (value !== undefined && t.value !== value) return false;
    return true;
  }

  private checkKw(k: string): boolean {
    return this.check("kw", k);
  }

  private checkOp(op: string): boolean {
    return this.check("op", op);
  }

  private eat(): Token {
    const t = this.peek();
    if (t.kind !== "eof") this.i++;
    return t;
  }

  private expectKw(k: string): Token {
    if (!this.checkKw(k)) {
      throw new VerilogError(`expected '${k}', got '${this.peek().value || this.peek().kind}'`, this.loc());
    }
    return this.eat();
  }

  private expectOp(op: string): Token {
    if (!this.checkOp(op)) {
      throw new VerilogError(`expected '${op}', got '${this.peek().value || this.peek().kind}'`, this.loc());
    }
    return this.eat();
  }

  private expectId(): Token {
    if (!this.check("id")) {
      throw new VerilogError(`expected identifier, got '${this.peek().value || this.peek().kind}'`, this.loc());
    }
    return this.eat();
  }

  private parseModule(): Module {
    const loc = this.loc();
    this.expectKw("module");
    const name = this.expectId().value;
    const params: Param[] = [];
    if (this.checkOp("#")) {
      this.eat();
      this.expectOp("(");
      if (this.checkKw("parameter") || this.check("id")) {
        params.push(...this.parseParamList());
      }
      this.expectOp(")");
    }
    const ports: Port[] = [];
    if (this.checkOp("(")) {
      this.eat();
      if (!this.checkOp(")")) ports.push(...this.parsePortList());
      this.expectOp(")");
    }
    this.expectOp(";");
    const items: Item[] = [];
    while (!this.checkKw("endmodule") && !this.check("eof")) {
      const got = this.parseItem();
      if (Array.isArray(got)) items.push(...got);
      else items.push(got);
    }
    this.expectKw("endmodule");
    return { name, params, ports, items, loc };
  }

  private parseParamList(): Param[] {
    const out: Param[] = [];
    do {
      if (this.checkOp(",")) this.eat();
      if (this.checkOp(")")) break;
      if (this.checkKw("parameter") || this.checkKw("localparam")) this.eat();
      const loc = this.loc();
      const name = this.expectId().value;
      this.expectOp("=");
      const value = this.parseExpr();
      out.push({ name, value, loc });
    } while (this.checkOp(","));
    return out;
  }

  private parsePortList(): Port[] {
    if (this.checkKw("input") || this.checkKw("output") || this.checkKw("inout")) {
      const ports: Port[] = [];
      do {
        if (this.checkOp(",")) {
          // ANSI: comma between port decls — but also between names.
          // If next is a direction keyword, new decl; else more names on previous.
        }
        if (this.checkOp(")")) break;
        if (this.checkKw("input") || this.checkKw("output") || this.checkKw("inout")) {
          ports.push(this.parsePortDecl(true));
        } else if (ports.length) {
          const last = ports[ports.length - 1]!;
          const loc = this.loc();
          const name = this.expectId().value;
          last.names.push({ name, unpacked: this.parseUnpacked(), loc });
        } else {
          throw new VerilogError("expected port declaration", this.loc());
        }
      } while (this.checkOp(",") && (this.eat(), true));
      return ports;
    }
    // non-ANSI name list
    const names: Port[] = [];
    do {
      if (this.checkOp(")")) break;
      if (this.checkOp(",")) this.eat();
      const loc = this.loc();
      const name = this.expectId().value;
      names.push({
        dir: "input",
        netType: null,
        packed: null,
        names: [{ name, unpacked: null, loc }],
        loc,
      });
    } while (this.checkOp(","));
    return names;
  }

  private parsePortDecl(inList: boolean): Port {
    const loc = this.loc();
    let dir: Port["dir"] = "input";
    if (this.checkKw("input") || this.checkKw("output") || this.checkKw("inout")) {
      dir = this.eat().value as Port["dir"];
    }
    let netType: Port["netType"] = null;
    while (this.checkKw("wire") || this.checkKw("reg") || this.checkKw("signed") || this.checkKw("unsigned")) {
      const v = this.eat().value;
      if (v === "wire" || v === "reg") netType = v as "wire" | "reg";
    }
    const packed = this.parsePacked();
    const names: Port["names"] = [];
    do {
      if (inList && (this.checkKw("input") || this.checkKw("output") || this.checkKw("inout"))) break;
      if (this.checkOp(";") || this.checkOp(")")) break;
      if (this.checkOp(",")) {
        this.eat();
        if (inList && (this.checkKw("input") || this.checkKw("output") || this.checkKw("inout"))) {
          this.i--; // put comma back conceptually — caller loop
          this.i++; // actually we already need to stop without consuming direction
          // rewind the comma so the port list loop sees it? We're inside do/while of port list.
          // Simpler: stop without consuming comma — but we already ate it.
          // Put it back:
          this.i--;
          break;
        }
      }
      if (!this.check("id")) break;
      const nloc = this.loc();
      const name = this.expectId().value;
      names.push({ name, unpacked: this.parseUnpacked(), loc: nloc });
      if (inList) break; // ANSI list: extra names handled by parent
    } while (this.checkOp(","));
    if (!inList) this.expectOp(";");
    if (!names.length) throw new VerilogError("expected port name", loc);
    return { dir, netType, packed, names, loc };
  }

  private parsePacked(): Range | null {
    if (!this.checkOp("[")) return null;
    this.eat();
    const msb = this.parseExpr();
    this.expectOp(":");
    const lsb = this.parseExpr();
    this.expectOp("]");
    return { msb, lsb };
  }

  private parseUnpacked(): Range | null {
    if (!this.checkOp("[")) return null;
    this.eat();
    const msb = this.parseExpr();
    this.expectOp(":");
    const lsb = this.parseExpr();
    this.expectOp("]");
    return { msb, lsb };
  }

  private parseItem(): Item | Item[] {
    const loc = this.loc();
    if (this.checkKw("input") || this.checkKw("output") || this.checkKw("inout")) {
      return { kind: "portDecl", port: this.parsePortDecl(false) };
    }
    if (this.checkKw("wire") || this.checkKw("reg") || this.checkKw("integer")) {
      const netType = this.eat().value as "wire" | "reg" | "integer";
      while (this.checkKw("signed") || this.checkKw("unsigned")) this.eat();
      const packed = netType === "integer" ? null : this.parsePacked();
      const names: { name: string; unpacked: Range | null; init: Expr | null; loc: Loc }[] = [];
      do {
        if (this.checkOp(",")) this.eat();
        const nloc = this.loc();
        const name = this.expectId().value;
        const unpacked = this.parseUnpacked();
        let init: Expr | null = null;
        if (this.checkOp("=")) {
          this.eat();
          init = this.parseExpr();
        }
        names.push({ name, unpacked, init, loc: nloc });
      } while (this.checkOp(","));
      this.expectOp(";");
      return { kind: "netDecl", netType, packed, names, loc };
    }
    if (this.checkKw("parameter") || this.checkKw("localparam")) {
      const local = this.checkKw("localparam");
      this.eat();
      const bunch: Item[] = [];
      do {
        if (this.checkOp(",")) this.eat();
        const nloc = this.loc();
        const name = this.expectId().value;
        this.expectOp("=");
        const value = this.parseExpr();
        bunch.push({ kind: "param", param: { name, value, loc: nloc }, local });
      } while (this.checkOp(","));
      this.expectOp(";");
      return bunch.length === 1 ? bunch[0]! : bunch;
    }
    if (this.checkKw("assign")) {
      this.eat();
      const lhs = this.parseLValue();
      this.expectOp("=");
      const rhs = this.parseExpr();
      this.expectOp(";");
      return { kind: "assign", lhs, rhs, loc };
    }
    if (this.checkKw("always")) {
      this.eat();
      let sens: Sens[] = [{ kind: "star" }];
      if (this.checkOp("@")) {
        this.eat();
        sens = this.parseSens();
      }
      const body = this.parseStmt();
      return { kind: "always", sens, body, loc };
    }
    if (this.checkKw("initial")) {
      this.eat();
      return { kind: "initial", body: this.parseStmt(), loc };
    }
    if (this.check("id")) {
      return this.parseInstance(loc);
    }
    throw new VerilogError(`unexpected '${this.peek().value}' in module body`, loc);
  }

  private parseInstance(loc: Loc): Item {
    const modName = this.expectId().value;
    const params: { name: string | null; value: Expr }[] = [];
    if (this.checkOp("#")) {
      this.eat();
      this.expectOp("(");
      if (this.checkOp(".")) {
        do {
          if (this.checkOp(",")) this.eat();
          if (this.checkOp(")")) break;
          this.expectOp(".");
          const pname = this.expectId().value;
          this.expectOp("(");
          const value = this.parseExpr();
          this.expectOp(")");
          params.push({ name: pname, value });
        } while (this.checkOp(","));
      } else if (!this.checkOp(")")) {
        do {
          if (this.checkOp(",")) this.eat();
          if (this.checkOp(")")) break;
          params.push({ name: null, value: this.parseExpr() });
        } while (this.checkOp(","));
      }
      this.expectOp(")");
    }
    const instName = this.expectId().value;
    this.expectOp("(");
    const conns: Conn[] = [];
    if (!this.checkOp(")")) {
      if (this.checkOp(".")) {
        do {
          if (this.checkOp(",")) this.eat();
          if (this.checkOp(")")) break;
          const cloc = this.loc();
          this.expectOp(".");
          const port = this.expectId().value;
          this.expectOp("(");
          const expr = this.checkOp(")") ? null : this.parseExpr();
          this.expectOp(")");
          conns.push({ kind: "named", port, expr, loc: cloc });
        } while (this.checkOp(","));
      } else {
        do {
          if (this.checkOp(",")) this.eat();
          if (this.checkOp(")")) break;
          const cloc = this.loc();
          if (this.checkOp(".")) {
            this.i--;
            break;
          }
          conns.push({ kind: "positional", expr: this.parseExpr(), loc: cloc });
        } while (this.checkOp(","));
      }
    }
    this.expectOp(")");
    this.expectOp(";");
    return { kind: "instance", modName, instName, params, conns, loc };
  }

  private parseSens(): Sens[] {
    this.expectOp("(");
    if (this.checkOp("*")) {
      this.eat();
      this.expectOp(")");
      return [{ kind: "star" }];
    }
    const list: Sens[] = [];
    do {
      if (this.checkKw("or") || this.checkOp(",") || this.checkKw("and")) this.eat();
      if (this.checkOp(")")) break;
      if (this.checkKw("posedge")) {
        this.eat();
        list.push({ kind: "posedge", expr: this.parsePrimary() });
      } else if (this.checkKw("negedge")) {
        this.eat();
        list.push({ kind: "negedge", expr: this.parsePrimary() });
      } else if (this.checkOp("*")) {
        this.eat();
        list.push({ kind: "star" });
      } else {
        list.push({ kind: "level", expr: this.parsePrimary() });
      }
    } while (this.checkKw("or") || this.checkOp(",") || this.checkKw("and"));
    this.expectOp(")");
    return list.length ? list : [{ kind: "star" }];
  }

  parseStmt(): Stmt {
    const loc = this.loc();
    if (this.checkKw("begin")) {
      this.eat();
      const stmts: Stmt[] = [];
      while (!this.checkKw("end") && !this.check("eof")) stmts.push(this.parseStmt());
      this.expectKw("end");
      return { kind: "block", stmts, loc };
    }
    if (this.checkKw("if")) {
      this.eat();
      this.expectOp("(");
      const cond = this.parseExpr();
      this.expectOp(")");
      const then = this.parseStmt();
      let els: Stmt | null = null;
      if (this.checkKw("else")) {
        this.eat();
        els = this.parseStmt();
      }
      return { kind: "if", cond, then, else: els, loc };
    }
    if (this.checkKw("case") || this.checkKw("casex") || this.checkKw("casez")) {
      this.eat();
      this.expectOp("(");
      const expr = this.parseExpr();
      this.expectOp(")");
      const items: { values: Expr[] | "default"; stmt: Stmt }[] = [];
      while (!this.checkKw("endcase") && !this.check("eof")) {
        if (this.checkKw("default")) {
          this.eat();
          this.expectOp(":");
          items.push({ values: "default", stmt: this.parseStmt() });
        } else {
          const values: Expr[] = [];
          do {
            if (this.checkOp(",")) this.eat();
            values.push(this.parseExpr());
          } while (this.checkOp(","));
          this.expectOp(":");
          items.push({ values, stmt: this.parseStmt() });
        }
      }
      this.expectKw("endcase");
      return { kind: "case", expr, items, loc };
    }
    if (this.checkKw("for")) {
      this.eat();
      this.expectOp("(");
      const init = this.parseAssignStmt(true);
      const cond = this.parseExpr();
      this.expectOp(";");
      const step = this.parseAssignStmt(true);
      this.expectOp(")");
      const body = this.parseStmt();
      return { kind: "for", init, cond, step, body, loc };
    }
    if (this.checkKw("forever")) {
      this.eat();
      return { kind: "forever", body: this.parseStmt(), loc };
    }
    if (this.checkKw("repeat")) {
      this.eat();
      this.expectOp("(");
      const count = this.parseExpr();
      this.expectOp(")");
      return { kind: "repeat", count, body: this.parseStmt(), loc };
    }
    if (this.checkOp("#")) {
      this.eat();
      const delay = this.parsePrimary();
      const stmt = this.checkOp(";") ? (this.eat(), { kind: "empty" as const, loc }) : this.parseStmt();
      return { kind: "delay", delay, stmt, loc };
    }
    if (this.check("sys")) {
      const name = this.eat().value;
      const args: Expr[] = [];
      if (this.checkOp("(")) {
        this.eat();
        if (!this.checkOp(")")) {
          do {
            if (this.checkOp(",")) this.eat();
            args.push(this.parseExpr());
          } while (this.checkOp(","));
        }
        this.expectOp(")");
      }
      this.expectOp(";");
      return { kind: "sys", name, args, loc };
    }
    if (this.checkOp(";")) {
      this.eat();
      return { kind: "empty", loc };
    }
    return this.parseAssignStmt(false);
  }

  private parseAssignStmt(inFor: boolean): Stmt {
    const loc = this.loc();
    const lhs = this.parseLValue();
    if (this.checkOp("<=")) {
      this.eat();
      const rhs = this.parseExpr();
      if (!inFor) this.expectOp(";");
      else if (this.checkOp(";")) this.eat();
      return { kind: "nba", lhs, rhs, loc };
    }
    if (this.checkOp("=")) {
      this.eat();
      const rhs = this.parseExpr();
      if (!inFor) this.expectOp(";");
      else if (this.checkOp(";")) this.eat();
      return { kind: "blocking", lhs, rhs, loc };
    }
    throw new VerilogError("expected assignment", loc);
  }

  private parseLValue(): LValue {
    const loc = this.loc();
    if (this.checkOp("{")) {
      this.eat();
      const parts: LValue[] = [];
      do {
        if (this.checkOp(",")) this.eat();
        parts.push(this.parseLValue());
      } while (this.checkOp(","));
      this.expectOp("}");
      return { kind: "concat", parts, loc };
    }
    let lv: LValue = { kind: "id", name: this.expectId().value, loc };
    for (;;) {
      if (this.checkOp("[")) {
        this.eat();
        const a = this.parseExpr();
        if (this.checkOp(":")) {
          this.eat();
          const b = this.parseExpr();
          this.expectOp("]");
          lv = { kind: "part", base: lv, msb: a, lsb: b, loc };
        } else {
          this.expectOp("]");
          lv = { kind: "index", base: lv, index: a, loc };
        }
        continue;
      }
      break;
    }
    return lv;
  }

  parseExpr(): Expr {
    return this.parseTernary();
  }

  private parseTernary(): Expr {
    const cond = this.parseBin(1);
    if (this.checkOp("?")) {
      const loc = this.loc();
      this.eat();
      const a = this.parseExpr();
      this.expectOp(":");
      const b = this.parseTernary();
      return { kind: "ternary", cond, a, b, loc };
    }
    return cond;
  }

  private parseBin(min: number): Expr {
    let left = this.parseUnary();
    for (;;) {
      const t = this.peek();
      if (t.kind !== "op" || PREC[t.value] === undefined) break;
      const prec = PREC[t.value]!;
      if (prec < min) break;
      const op = this.eat().value;
      const right = this.parseBin(prec + 1);
      left = { kind: "bin", op, left, right, loc: left.kind === "num" ? left.loc : (left as { loc: Loc }).loc };
    }
    return left;
  }

  private parseUnary(): Expr {
    const loc = this.loc();
    if (this.checkOp("~") || this.checkOp("!") || this.checkOp("-") || this.checkOp("+") || this.checkOp("&") || this.checkOp("|") || this.checkOp("^") || this.checkOp("~&") || this.checkOp("~|") || this.checkOp("~^") || this.checkOp("^~")) {
      const op = this.eat().value;
      return { kind: "unary", op, expr: this.parseUnary(), loc };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();
    for (;;) {
      if (this.checkOp("[")) {
        const loc = this.loc();
        this.eat();
        const a = this.parseExpr();
        if (this.checkOp(":")) {
          this.eat();
          const b = this.parseExpr();
          this.expectOp("]");
          expr = { kind: "part", base: expr, msb: a, lsb: b, loc };
        } else {
          this.expectOp("]");
          expr = { kind: "index", base: expr, index: a, loc };
        }
        continue;
      }
      break;
    }
    return expr;
  }

  private parsePrimary(): Expr {
    const loc = this.loc();
    if (this.check("num")) {
      const t = this.eat();
      return { kind: "num", width: t.width ?? null, value: t.num ?? 0n, xz: t.xz ?? 0n, loc };
    }
    if (this.check("str")) {
      return { kind: "str", value: this.eat().value, loc };
    }
    if (this.check("sys")) {
      const name = this.eat().value;
      const args: Expr[] = [];
      if (this.checkOp("(")) {
        this.eat();
        if (!this.checkOp(")")) {
          do {
            if (this.checkOp(",")) this.eat();
            args.push(this.parseExpr());
          } while (this.checkOp(","));
        }
        this.expectOp(")");
      }
      return { kind: "sys", name, args, loc };
    }
    if (this.check("id")) {
      return { kind: "id", name: this.eat().value, loc };
    }
    if (this.checkOp("(")) {
      this.eat();
      const e = this.parseExpr();
      this.expectOp(")");
      return e;
    }
    if (this.checkOp("{")) {
      this.eat();
      const first = this.parseExpr();
      if (this.checkOp("{")) {
        this.eat();
        const inner = this.parseExpr();
        this.expectOp("}");
        this.expectOp("}");
        return { kind: "replicate", count: first, expr: inner, loc };
      }
      const parts = [first];
      while (this.checkOp(",")) {
        this.eat();
        parts.push(this.parseExpr());
      }
      this.expectOp("}");
      return { kind: "concat", parts, loc };
    }
    throw new VerilogError(`unexpected '${this.peek().value || this.peek().kind}' in expression`, loc);
  }
}

export function parseVerilog(src: string): Module[] {
  return new Parser(src).parse();
}
