export type Diff = "Easy" | "Medium" | "Hard" | "Expert";

export type LearnPort = {
  name: string;
  dir: "input" | "output" | "inout";
  width: number;
};

export type LearnMeta = {
  id: string;
  level: number;
  n: number;
  title: string;
  diff: Diff;
  tags: string[];
  i: string;
  o: string;
  rel: string;
  top: string;
  ports: LearnPort[];
  seq: boolean;
};

export type LearnPack = {
  golden: string;
  stub: string;
  why: string;
  clk: string;
  fail: string;
};

export type LearnProblem = LearnMeta & LearnPack;

export type Vector = Record<string, number>;

export type TestCase = {
  id: string;
  hidden: boolean;
  /** Combo: one poke. Sequential: one poke per cycle after reset. */
  steps: Vector[];
};

export type CaseResult = {
  id: string;
  hidden: boolean;
  ok: boolean;
  cycles: number;
  expected: Record<string, string>;
  got: Record<string, string>;
  detail?: string;
};

export type JudgeResult = {
  status: "accepted" | "wrong" | "compile" | "error";
  message: string;
  ms: number;
  passed: number;
  total: number;
  cases: CaseResult[];
};

export type ProgressEntry = {
  status: "ac" | "attempted";
  at: number;
  ms?: number;
};
