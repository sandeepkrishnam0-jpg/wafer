/** Teaching sign-off flow. Mock reports, not Synopsys, Cadence, or a foundry run. */

export type ForgeStepId =
  | "netlist"
  | "floorplan"
  | "power"
  | "place"
  | "cts"
  | "route"
  | "pex"
  | "sta"
  | "drc"
  | "gds";

export type ViolationKind = "setup" | "hold" | "drc" | "lvs" | "ir" | "congestion";

export type ForgeViolation = {
  id: string;
  kind: ViolationKind;
  where: string;
  slackNs: number | null;
  detail: string;
  hint: string;
};

export type ForgeReport = {
  id: ForgeStepId;
  tool: string;
  seed: number;
  fix: boolean;
  ok: boolean;
  utilization: number;
  wnsNs: number;
  tnsNs: number;
  drc: number;
  lvs: number;
  violations: ForgeViolation[];
  metrics: { label: string; value: string }[];
  log: string[];
};

export const FORGE_STEPS: { id: ForgeStepId; label: string; tool: string }[] = [
  { id: "netlist", label: "RTL netlist", tool: "forge-synth" },
  { id: "floorplan", label: "Floorplanning", tool: "forge-fp" },
  { id: "power", label: "Power planning", tool: "forge-pg" },
  { id: "place", label: "Placement", tool: "forge-place" },
  { id: "cts", label: "CTS", tool: "forge-cts" },
  { id: "route", label: "Routing", tool: "forge-route" },
  { id: "pex", label: "Parasitic extraction", tool: "forge-pex" },
  { id: "sta", label: "STA", tool: "forge-sta" },
  { id: "drc", label: "DRC / LVS", tool: "forge-signoff" },
  { id: "gds", label: "GDSII signoff", tool: "forge-gds" },
];

const ORDER = FORGE_STEPS.map((s) => s.id);

export function forgeIndex(id: ForgeStepId): number {
  return ORDER.indexOf(id);
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashDesign(name: string): number {
  let h = 2166136261;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619);
  return h >>> 0;
}

function n(rng: () => number, lo: number, hi: number): number {
  return lo + rng() * (hi - lo);
}

function round(v: number, digits = 2): number {
  const p = 10 ** digits;
  return Math.round(v * p) / p;
}

const HINT: Record<ViolationKind, string> = {
  setup: "The path is longer than the 20 ns clock. Size the endpoint cell or cut the logic with a pipeline flop.",
  hold: "Data changed before the clock. A delay buffer on that net fixes hold. Do not slow the whole clock for one hold path.",
  drc: "Two metal shapes are closer than the foundry rule. Spread the route or switch the short segment to the next layer.",
  lvs: "The layout devices do not match the netlist. A missing via or a shorted net is the usual cause.",
  ir: "The rail sags under the adder. Widen the strap or add a via stack. Do not ignore a drop above about 40 mV.",
  congestion: "Too many wires want the same channel. Lower the placement density or move the macro.",
};

function violation(kind: ViolationKind, where: string, slackNs: number | null, detail: string): ForgeViolation {
  return { id: `${kind}-${where}`, kind, where, slackNs, detail, hint: HINT[kind] };
}

export function runForgeStep(
  id: ForgeStepId,
  input: { design: string; seed: number; fix: boolean; prior: ForgeReport | null },
): ForgeReport {
  const design = input.design.trim() || "dut";
  const rng = mulberry32((input.seed ^ hashDesign(design) ^ (forgeIndex(id) + 1) * 997) >>> 0);
  const cells = 400 + (hashDesign(design) % 900);
  const flops = Math.round(cells * 0.18);
  const priorV = input.fix || !input.prior ? [] : input.prior.violations;
  const kept = priorV.filter((v) => v.kind === "setup" || v.kind === "hold" || v.kind === "ir" || v.kind === "congestion");
  const fresh: ForgeViolation[] = [];
  const log: string[] = [
    `# forge  teaching terminal   design ${design}   seed ${input.seed}${input.fix ? "   fix" : ""}`,
    `# not Design Compiler, Innovus, PrimeTime, or a foundry deck`,
  ];

  let util = input.prior?.utilization ?? 0;
  let wns = input.prior?.wnsNs ?? 0.4;
  let drc = input.prior?.drc ?? 0;
  let lvs = input.prior?.lvs ?? 0;

  const roll = (p: number) => !input.fix && rng() < p;

  if (id === "netlist") {
    util = 0;
    wns = 0;
    drc = 0;
    lvs = 0;
    log.push(
      `forge-synth> read_verilog ${design}.v`,
      `forge-synth> hierarchy -top ${design}`,
      `forge-synth> synth -flatten`,
      `forge-synth> abc -liberty teaching.lib`,
      `forge-synth> stat`,
      `   cells ${cells}   flops ${flops}   nets ${cells + 40}`,
      `forge-synth> write_verilog ${design}.netlist.v`,
      "Done. Combinational clouds and flops only. initial blocks were dropped.",
    );
  } else if (id === "floorplan") {
    util = round(n(rng, 52, 68), 1);
    const aspect = round(n(rng, 0.9, 1.15), 2);
    log.push(
      `forge-fp> initialize_floorplan -die_aspect ${aspect} -core_utilization ${util}`,
      `forge-fp> place_pins -random`,
      `forge-fp> set_placement_padding -global 2`,
      `Die core is open. Target utilization ${util}%.`,
    );
    if (roll(0.25)) {
      fresh.push(violation("congestion", "core/south_channel", null, "Pin density on the south edge leaves one channel over 90%."));
      log.push("WARN  south channel looks tight. Placement may overflow.");
    }
  } else if (id === "power") {
    const drop = round(n(rng, 12, 55), 1);
    log.push(
      "forge-pg> create_power_straps -layers {M8 M9} -width 2.4",
      "forge-pg> connect_pg_net VDD VSS",
      `forge-pg> analyze_ir_drop`,
      `   worst rail drop ${drop} mV on VDD`,
    );
    if (roll(0.35) || drop > 40) {
      fresh.push(violation("ir", "VDD/adder_row", null, `Static IR drop is ${drop} mV. The strap is too thin for the adder row.`));
      log.push(`WARN  IR ${drop} mV exceeds the 40 mV teaching budget.`);
    } else {
      log.push("IR drop is inside the teaching budget.");
    }
  } else if (id === "place") {
    util = round(n(rng, 58, 82), 1);
    const slack = round(n(rng, -0.8, 0.35), 2);
    log.push(
      "forge-place> place_opt -effort medium",
      `forge-place> report_utilization`,
      `   utilization ${util}%`,
      `forge-place> report_timing -max_paths 1`,
      `   slack ${slack} ns   group clk`,
    );
    if (slack < 0) {
      wns = slack;
      fresh.push(
        violation(
          "setup",
          `${design}/add_u3/Y -> ${design}/q_reg[4]/D`,
          slack,
          `Setup slack ${slack} ns. The adder cloud does not finish inside 20 ns after placement.`,
        ),
      );
      log.push("VIOL  setup. The placed cells sit too far apart for this period.");
    } else {
      wns = slack;
      log.push("Setup is positive at this placement. It can still move after routing.");
    }
  } else if (id === "cts") {
    const skew = round(n(rng, 0.04, 0.22), 3);
    const hold = round(n(rng, -0.15, 0.12), 3);
    log.push(
      "forge-cts> clock_opt -buffer_list {BUF_X1 BUF_X4}",
      `forge-cts> report_clock_skew`,
      `   skew ${skew} ns`,
      `forge-cts> report_timing -delay_type min -max_paths 1`,
      `   hold slack ${hold} ns`,
    );
    if (hold < 0) {
      fresh.push(
        violation(
          "hold",
          `${design}/q_reg[1]/Q -> ${design}/q_reg[2]/D`,
          hold,
          `Hold slack ${hold} ns. The clock arrived late and the data was already gone.`,
        ),
      );
      log.push("VIOL  hold. A short path raced the clock tree.");
    } else {
      log.push("Hold is clean after the clock tree.");
    }
    if (kept.some((v) => v.kind === "setup")) log.push("NOTE  setup from placement is still open. CTS did not resize the datapath.");
  } else if (id === "route") {
    const added = input.fix ? 0 : Math.floor(n(rng, 0, 9));
    drc = added;
    const wl = Math.round(n(rng, 12, 40) * 1000);
    log.push(
      "forge-route> route_auto",
      `forge-route> report_wire_length`,
      `   total ${wl} um`,
      `forge-route> verify_drc -quiet`,
      `   violations ${drc}`,
    );
    if (drc > 0) {
      fresh.push(violation("drc", "M3/net_142", null, `${drc} spacing hits on M3. One is a short jog beside the register file.`));
      log.push("VIOL  DRC. Routing finished, the drawing did not.");
    } else {
      log.push("DRC count is 0 on this teaching deck.");
    }
    if (roll(0.3)) {
      const slack = round(n(rng, -0.45, -0.05), 2);
      wns = Math.min(wns, slack);
      fresh.push(
        violation("setup", `${design}/pc_reg/Q -> ${design}/imem_addr`, slack, `Routed nets added ${slack} ns. Extraction has not run yet; this is a route estimate.`),
      );
      log.push(`VIOL  setup estimate ${slack} ns after detours.`);
    }
  } else if (id === "pex") {
    const cap = round(n(rng, 1.1, 1.8), 2);
    log.push(
      "forge-pex> extract_rc -coupling",
      `forge-pex> write_spef ${design}.spef`,
      `   average coupling factor ${cap}x vs the pre-route guess`,
      "Annotated SPEF is ready for timing. This is not a StarRC or Quantus deck.",
    );
  } else if (id === "sta") {
    const extra = input.fix ? 0.3 : round(n(rng, -0.35, 0.15), 2);
    const base = kept.find((v) => v.kind === "setup")?.slackNs ?? wns;
    wns = round(Math.min(base, extra), 2);
    if (input.fix) wns = round(Math.max(0.05, Math.abs(base) * 0 + 0.08), 2);
    log.push(
      "forge-sta> read_spef",
      "forge-sta> create_clock -name clk -period 20 [get_ports clk]",
      "forge-sta> report_timing -delay_type max -max_paths 3",
    );
    if (wns < 0) {
      fresh.push(
        violation(
          "setup",
          `${design}/launch_reg/CK -> ${design}/capture_reg/D`,
          wns,
          `Worst negative slack ${wns} ns. Data required time is the clock edge. Arrival is later.`,
        ),
      );
      log.push(`Startpoint  ${design}/launch_reg/CK`);
      log.push(`Endpoint    ${design}/capture_reg/D`);
      log.push(`Path group  clk`);
      log.push(`Slack       ${wns} ns   VIOLATED`);
    } else {
      log.push(`Slack       ${wns} ns   MET`);
    }
    const hold = kept.find((v) => v.kind === "hold");
    if (hold && !input.fix) {
      fresh.push(hold);
      log.push(`Hold        ${hold.slackNs} ns   ${hold.where}   VIOLATED`);
    } else if (input.fix) {
      log.push("Hold        0.04 ns   MET after delay buffers");
    }
  } else if (id === "drc") {
    if (!input.fix && drc === 0 && roll(0.4)) drc = 1 + Math.floor(rng() * 4);
    if (input.fix) {
      drc = 0;
      lvs = 0;
    } else if (roll(0.2)) {
      lvs = 1 + Math.floor(rng() * 3);
    }
    log.push("forge-signoff> verify_drc", `   DRC violations ${drc}`, "forge-signoff> verify_lvs", `   LVS mismatches ${lvs}`);
    if (drc > 0) fresh.push(violation("drc", "M2/spacing", null, `${drc} DRC hits remain. Spacing, not a logical bug.`));
    if (lvs > 0) fresh.push(violation("lvs", "net_vdd_io", null, `${lvs} layout devices do not match the netlist.`));
    if (drc === 0 && lvs === 0) log.push("DRC and LVS are clean on this teaching check.");
  } else {
    const openTiming = !input.fix && (wns < 0 || kept.some((v) => v.kind === "setup" || v.kind === "hold"));
    const blocked = !input.fix && (drc > 0 || lvs > 0 || openTiming);
    log.push(
      `forge-gds> stream_out ${design}.gds`,
      blocked ? "REFUSING signoff. Timing, DRC, or LVS is still open." : "SIGNED  teaching only. This file is not a foundry stream.",
      blocked ? "Fix the report, then run this step again." : `stream ${design}-teaching.gds.txt written in the log, not to a PDK.`,
    );
    if (blocked && drc > 0) fresh.push(violation("drc", "signoff", null, `${drc} DRC hits are still open.`));
    if (blocked && lvs > 0) fresh.push(violation("lvs", "signoff", null, `${lvs} LVS mismatches are still open.`));
    if (blocked && openTiming) {
      fresh.push(violation("setup", "signoff", wns < 0 ? wns : null, "Timing is still open. Size the failing cell or insert the hold buffer, then run STA again."));
    }
  }

  if (input.fix && id !== "netlist") {
    log.push("forge-fix> applying the suggested edit for this stage only");
    if (id === "place" || id === "sta" || id === "gds") log.push("forge-fix> size_cell capture BUF_X8");
    if (id === "cts" || id === "sta") log.push("forge-fix> insert_buffer hold_path DELAY_X2");
    if (id === "power") log.push("forge-fix> widen_strap VDD 4.8");
    if (id === "route" || id === "drc") log.push("forge-fix> spread_wires M3 -gap 0.14");
    if (id === "floorplan") log.push("forge-fix> set_placement_density 0.62");
    wns = round(Math.max(wns, 0.06), 2);
    if (id === "drc" || id === "route" || id === "gds") {
      drc = 0;
      lvs = 0;
    }
  }

  const violations = input.fix ? [] : [...kept.filter((v) => !fresh.some((f) => f.kind === v.kind && f.where === v.where)), ...fresh];
  const worst = violations.reduce((m, v) => (v.slackNs != null ? Math.min(m, v.slackNs) : m), wns);
  wns = round(worst, 2);
  const tns = round(violations.reduce((s, v) => s + (v.slackNs != null && v.slackNs < 0 ? v.slackNs : 0), 0), 2);
  const ok = violations.length === 0 && drc === 0 && lvs === 0 && wns >= 0;

  return {
    id,
    tool: FORGE_STEPS.find((s) => s.id === id)?.tool ?? "forge",
    seed: input.seed,
    fix: input.fix,
    ok,
    utilization: util,
    wnsNs: wns,
    tnsNs: tns,
    drc,
    lvs,
    violations,
    metrics: [
      { label: "Utilization", value: util ? `${util}%` : "—" },
      { label: "WNS", value: `${wns} ns` },
      { label: "TNS", value: `${tns} ns` },
      { label: "DRC", value: String(drc) },
      { label: "LVS", value: String(lvs) },
    ],
    log,
  };
}
