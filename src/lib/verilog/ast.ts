export type Loc = { line: number; col: number };

export type Range = { msb: Expr; lsb: Expr };

export type PortDir = "input" | "output" | "inout";

export type Port = {
  dir: PortDir;
  netType: "wire" | "reg" | null;
  packed: Range | null;
  names: { name: string; unpacked: Range | null; loc: Loc }[];
  loc: Loc;
};

export type Param = { name: string; value: Expr; loc: Loc };

export type Module = {
  name: string;
  params: Param[];
  ports: Port[];
  items: Item[];
  loc: Loc;
};

export type Item =
  | { kind: "portDecl"; port: Port }
  | { kind: "netDecl"; netType: "wire" | "reg" | "integer"; packed: Range | null; names: { name: string; unpacked: Range | null; init: Expr | null; loc: Loc }[]; loc: Loc }
  | { kind: "param"; param: Param; local: boolean }
  | { kind: "assign"; lhs: LValue; rhs: Expr; loc: Loc }
  | { kind: "always"; sens: Sens[]; body: Stmt; loc: Loc }
  | { kind: "initial"; body: Stmt; loc: Loc }
  | { kind: "instance"; modName: string; instName: string; params: { name: string | null; value: Expr }[]; conns: Conn[]; loc: Loc };

export type Conn =
  | { kind: "named"; port: string; expr: Expr | null; loc: Loc }
  | { kind: "positional"; expr: Expr | null; loc: Loc };

export type Sens =
  | { kind: "star" }
  | { kind: "posedge"; expr: Expr }
  | { kind: "negedge"; expr: Expr }
  | { kind: "level"; expr: Expr };

export type Stmt =
  | { kind: "block"; stmts: Stmt[]; loc: Loc }
  | { kind: "if"; cond: Expr; then: Stmt; else: Stmt | null; loc: Loc }
  | { kind: "case"; expr: Expr; items: { values: Expr[] | "default"; stmt: Stmt }[]; loc: Loc }
  | { kind: "for"; init: Stmt; cond: Expr; step: Stmt; body: Stmt; loc: Loc }
  | { kind: "forever"; body: Stmt; loc: Loc }
  | { kind: "repeat"; count: Expr; body: Stmt; loc: Loc }
  | { kind: "delay"; delay: Expr; stmt: Stmt | null; loc: Loc }
  | { kind: "blocking"; lhs: LValue; rhs: Expr; loc: Loc }
  | { kind: "nba"; lhs: LValue; rhs: Expr; loc: Loc }
  | { kind: "sys"; name: string; args: Expr[]; loc: Loc }
  | { kind: "empty"; loc: Loc };

export type LValue =
  | { kind: "id"; name: string; loc: Loc }
  | { kind: "index"; base: LValue; index: Expr; loc: Loc }
  | { kind: "part"; base: LValue; msb: Expr; lsb: Expr; loc: Loc }
  | { kind: "concat"; parts: LValue[]; loc: Loc };

export type Expr =
  | { kind: "num"; width: number | null; value: bigint; xz: bigint; loc: Loc }
  | { kind: "id"; name: string; loc: Loc }
  | { kind: "str"; value: string; loc: Loc }
  | { kind: "unary"; op: string; expr: Expr; loc: Loc }
  | { kind: "bin"; op: string; left: Expr; right: Expr; loc: Loc }
  | { kind: "ternary"; cond: Expr; a: Expr; b: Expr; loc: Loc }
  | { kind: "concat"; parts: Expr[]; loc: Loc }
  | { kind: "replicate"; count: Expr; expr: Expr; loc: Loc }
  | { kind: "index"; base: Expr; index: Expr; loc: Loc }
  | { kind: "part"; base: Expr; msb: Expr; lsb: Expr; loc: Loc }
  | { kind: "sys"; name: string; args: Expr[]; loc: Loc };

export class VerilogError extends Error {
  line: number;
  col: number;
  constructor(message: string, loc: Loc) {
    super(`${loc.line}:${loc.col}: ${message}`);
    this.name = "VerilogError";
    this.line = loc.line;
    this.col = loc.col;
  }
}
