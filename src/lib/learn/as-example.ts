import type { Example } from "@/lib/soc/examples";
import { dataInputs, dataOutputs } from "./judge";
import type { LearnProblem } from "./types";

export function problemToExample(p: LearnProblem, source: string): Example {
  const ins = dataInputs(p.ports);
  const outs = dataOutputs(p.ports);
  const probes = [
    ...p.ports.filter((x) => x.name === "clk" || x.name === "rst" || x.name === "rst_n").map((x) => x.name),
    ...ins.map((x) => x.name),
    ...outs.map((x) => x.name),
  ];
  return {
    id: p.id,
    name: p.title,
    blurb: p.rel,
    top: p.top,
    source,
    probes,
    drivers: ins.map((x) => ({ name: x.name, width: x.width, value: 0 })),
    runCycles: p.seq ? 8 : 1,
    die: {
      blocks: [
        {
          id: "dut",
          label: p.top,
          sub: p.diff,
          x: 0.22,
          y: 0.28,
          w: 0.56,
          h: 0.44,
          kind: p.seq ? "core" : "alu",
          nets: outs.slice(0, 4).map((o) => ({ label: o.name, net: o.name })),
        },
      ],
      links: [],
    },
    memViews: [],
    chapter: "lab",
    diff: p.diff,
    contract: { i: p.i, o: p.o, rel: p.rel },
    why: p.why,
    clkNote: p.clk,
    fail: p.fail,
    flow: "Spec → RTL → Wafer judge (golden I/O) → Icarus/Verilator → OpenLane",
  };
}
