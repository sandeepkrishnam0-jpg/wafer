import { glossaryMarkdown } from "../glossary.ts";
import {
  bandgap,
  bjtCollector,
  diffPairGain,
  diodeVoltage,
  inverterTrip,
  mirrorCurrent,
  mosDrain,
  phaseMarginDeg,
  sigmaVtMv,
  thermalVoltage,
  unityGainHz,
  vbe,
} from "./physics.ts";

export type Knob = {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
};

export type Metric = { label: string; value: string };

export type Readout = {
  pass: boolean;
  hint: string;
  metrics: Metric[];
};

export type SymbolKind = "diode" | "resistor" | "bjt" | "mos" | "inv" | "mirror" | "diff" | "ota" | "bandgap" | "pair";

export type Level = {
  id: number;
  title: string;
  aim: string;
  derivation: string[];
  industry: string;
  knobs: Knob[];
  defaults: Record<string, number>;
  golden: Record<string, number>;
  symbol: SymbolKind;
  axis: { x: string; y: string };
  eval: (k: Record<string, number>) => Readout;
  curve: (k: Record<string, number>) => { x: number; y: number }[];
};

function n(k: Record<string, number>, id: string, fallback: number): number {
  const v = k[id];
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

function near(value: number, target: number, frac: number): boolean {
  return Math.abs(value - target) <= Math.abs(target) * frac;
}

function f3(v: number): string {
  if (!Number.isFinite(v)) return "n/a";
  const a = Math.abs(v);
  if (a !== 0 && (a < 0.001 || a >= 1e4)) return v.toExponential(2);
  return v.toFixed(3);
}

function sweep(from: number, to: number, steps: number, at: (t: number) => { x: number; y: number }) {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < steps; i++) out.push(at(from + ((to - from) * i) / (steps - 1)));
  return out;
}

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Diode law",
    aim: "Forward-bias a silicon junction to 0.70 V ± 20 mV. The check uses n = 1 and 27 °C.",
    symbol: "diode",
    axis: { x: "I (µA)", y: "Vd (V)" },
    knobs: [
      { id: "i_uA", label: "Forward current", unit: "µA", min: 0.1, max: 1000, step: 0.1 },
      { id: "is_fA", label: "Saturation Is", unit: "fA", min: 0.1, max: 20, step: 0.1 },
      { id: "n", label: "Ideality n", unit: "", min: 1, max: 2, step: 0.01 },
      { id: "temp_c", label: "Temperature", unit: "°C", min: -40, max: 125, step: 1 },
    ],
    defaults: { i_uA: 1, is_fA: 1, n: 1, temp_c: 27 },
    golden: { i_uA: 800, is_fA: 1, n: 1, temp_c: 27 },
    derivation: [
      "A pn junction in forward bias follows the Shockley equation, I = Is·(exp(Vd / (n·Vt)) − 1).",
      "Invert it: Vd = n·Vt·ln(I/Is + 1). That is the whole level.",
      "Vt = kT/q. At 27 °C, T = 300.15 K and Vt is about 25.9 mV. k and q are physical constants, not fit knobs.",
      "Worked point, not the target: I = 1 µA, Is = 1 fA, n = 1. I/Is = 1e9, ln(1e9) ≈ 20.7, so Vd ≈ 20.7 × 25.9 mV ≈ 0.54 V.",
      "Ten times more current adds n·Vt·ln(10) ≈ 60 mV when n = 1. That is why a diode is a thermometer and a log amp.",
      "The target window is 0.68 V to 0.72 V. Raise I, or you will sit on the worked point forever.",
    ],
    industry: "A bandgap core and an ESD diode both use this law, but a foundry Is moves with area and with the corner. Designers sweep SS/FF and −40 °C to 125 °C. They do not tape out a single Is. On a 4 nm SoC the same junction is also a leakage path when it is supposed to be off.",
    eval: (k) => {
      const i = n(k, "i_uA", 1) * 1e-6;
      const is = n(k, "is_fA", 1) * 1e-15;
      const ide = n(k, "n", 1);
      const temp = n(k, "temp_c", 27);
      const vd = diodeVoltage(i, is, ide, temp);
      const vt = thermalVoltage(temp);
      const pass = Math.abs(ide - 1) < 0.02 && Math.abs(temp - 27) < 0.6 && vd >= 0.68 && vd <= 0.72;
      return {
        pass,
        hint: pass ? "0.70 V window. The log came from the junction, not from a lookup table." : "Hold n = 1 and 27 °C. Vd climbs ~60 mV per decade of current.",
        metrics: [
          { label: "Vt", value: `${(vt * 1e3).toFixed(2)} mV` },
          { label: "I/Is", value: f3(i / is) },
          { label: "Vd", value: `${vd.toFixed(3)} V` },
        ],
      };
    },
    curve: (k) =>
      sweep(0, 1, 28, (t) => {
        const iUa = Math.exp(Math.log(0.1) + t * (Math.log(1000) - Math.log(0.1)));
        const vd = diodeVoltage(iUa * 1e-6, n(k, "is_fA", 1) * 1e-15, n(k, "n", 1), n(k, "temp_c", 27));
        return { x: iUa, y: vd };
      }),
  },
  {
    id: 2,
    title: "Ohm and the rail",
    aim: "Draw 1.00 mA ± 5% from a 1.8 V rail. Power is part of the answer, not a side note.",
    symbol: "resistor",
    axis: { x: "R (Ω)", y: "I (mA)" },
    knobs: [
      { id: "v_v", label: "Rail", unit: "V", min: 0.6, max: 3.3, step: 0.05 },
      { id: "r_ohm", label: "Resistor", unit: "Ω", min: 100, max: 20000, step: 10 },
    ],
    defaults: { v_v: 1.8, r_ohm: 10000 },
    golden: { v_v: 1.8, r_ohm: 1800 },
    derivation: [
      "Ohm: V = I·R, so I = V/R. Power in the resistor is P = V·I = V²/R = I²·R.",
      "Worked point: 1.0 V across 1.0 kΩ is 1.0 mA and 1.0 mW. Nothing analog has happened yet. This is the budget.",
      "A 1.8 V rail that must feed 1 mA wants R = V/I = 1.8 / 0.001 = 1.8 kΩ. Then P = 1.8 mW.",
      "On a chip the resistor is diffusion, poly, or metal. Metal is the power grid. Its R is small and the drop is I·R along the strap.",
    ],
    industry: "A 0.8 V core with a 50 mV IR-drop budget can spend that budget in the package balls before it reaches the cell. Static IR is this equation. Dynamic IR is the same R with a current spike. Signoff tools (RedHawk, Voltus) solve the grid. You still have to know 50 mV / 200 mA is 250 mΩ.",
    eval: (k) => {
      const v = n(k, "v_v", 1.8);
      const r = Math.max(n(k, "r_ohm", 10000), 1);
      const i = v / r;
      const p = v * i;
      const pass = near(v, 1.8, 0.02) && near(i, 0.001, 0.05);
      return {
        pass,
        hint: pass ? "1 mA at 1.8 V. Remember the milliwatts when you put a thousand of these on a die." : "I = V/R. The rail the check wants is 1.8 V, and the current is 1 mA.",
        metrics: [
          { label: "I", value: `${(i * 1e3).toFixed(3)} mA` },
          { label: "P", value: `${(p * 1e3).toFixed(2)} mW` },
          { label: "R", value: `${r.toFixed(0)} Ω` },
        ],
      };
    },
    curve: (k) =>
      sweep(200, 8000, 28, (r) => ({
        x: r,
        y: (n(k, "v_v", 1.8) / r) * 1e3,
      })),
  },
  {
    id: 3,
    title: "BJT and Early",
    aim: "Set Ib so Ic is 100 µA ± 8% at Vce = 1 V, with β = 100 and VA = 50 V.",
    symbol: "bjt",
    axis: { x: "Vce (V)", y: "Ic (µA)" },
    knobs: [
      { id: "ib_uA", label: "Base current", unit: "µA", min: 0.1, max: 5, step: 0.01 },
      { id: "beta", label: "β", unit: "", min: 20, max: 300, step: 1 },
      { id: "va", label: "Early VA", unit: "V", min: 10, max: 200, step: 1 },
      { id: "vce", label: "Vce", unit: "V", min: 0.2, max: 5, step: 0.05 },
    ],
    defaults: { ib_uA: 0.2, beta: 100, va: 50, vce: 1 },
    golden: { ib_uA: 0.98, beta: 100, va: 50, vce: 1 },
    derivation: [
      "In forward active, Ic ≈ β·Ib if you ignore the collector slope. β is Ic/Ib, not a constant of nature.",
      "Early effect: the collector-base depletion eats the base as Vce rises, so Ic grows. Ic = β·Ib·(1 + Vce/VA).",
      "Worked point: β = 100, Ib = 1 µA, VA = ∞. Ic = 100 µA. With VA = 50 V and Vce = 1 V the same Ib gives Ic = 100·(1 + 1/50) = 102 µA.",
      "So the Ib that lands on 100 µA is a little under 1 µA. Solve Ib = 100 µA / (β·(1 + Vce/VA)).",
    ],
    industry: "A lateral PNP in an old bipolar flow has a low, wide β. Designers do not bias a mirror with raw β. They degenerate the emitters so the copy ratio is a resistor ratio. On a modern BiCMOS SerDes the NPN is fast and still Early-limited. The VA you use in a hand calc is a guess until the .model says otherwise.",
    eval: (k) => {
      const ib = n(k, "ib_uA", 0.2) * 1e-6;
      const beta = n(k, "beta", 100);
      const va = n(k, "va", 50);
      const vce = n(k, "vce", 1);
      const ic = bjtCollector(ib, beta, va, vce);
      const pass = near(beta, 100, 0.02) && near(va, 50, 0.04) && near(vce, 1, 0.05) && near(ic, 100e-6, 0.08);
      return {
        pass,
        hint: pass ? "100 µA collector, Early included. β set the current. VA bent it." : "Keep β = 100, VA = 50 V, Vce = 1 V. Solve for Ib. A naked 1 µA is a little high.",
        metrics: [
          { label: "Ic", value: `${(ic * 1e6).toFixed(2)} µA` },
          { label: "β·Ib", value: `${((beta * ib) * 1e6).toFixed(2)} µA` },
          { label: "Early lift", value: `${((1 + vce / va) * 100).toFixed(1)} %` },
        ],
      };
    },
    curve: (k) =>
      sweep(0.2, 5, 28, (vce) => ({
        x: vce,
        y: bjtCollector(n(k, "ib_uA", 0.2) * 1e-6, n(k, "beta", 100), n(k, "va", 50), vce) * 1e6,
      })),
  },
  {
    id: 4,
    title: "MOS square law",
    aim: "Size W/L so Id is 100 µA ± 10% at 200 mV overdrive. kp stays 200 µA/V².",
    symbol: "mos",
    axis: { x: "W/L", y: "Id (µA)" },
    knobs: [
      { id: "vov", label: "Overdrive Vgs−Vt", unit: "V", min: 0.1, max: 0.5, step: 0.01 },
      { id: "kp_uA", label: "µCox", unit: "µA/V²", min: 50, max: 400, step: 10 },
      { id: "wl", label: "W/L", unit: "", min: 0.5, max: 40, step: 0.5 },
    ],
    defaults: { vov: 0.2, kp_uA: 200, wl: 1 },
    golden: { vov: 0.2, kp_uA: 200, wl: 25 },
    derivation: [
      "Saturation, long channel, λ = 0: Id = ½·µCox·(W/L)·(Vgs − Vt)².",
      "Call Vov = Vgs − Vt and kp = µCox. Then Id = ½·kp·(W/L)·Vov².",
      "Worked point: kp = 200 µA/V², Vov = 0.2 V, W/L = 1. Vov² = 0.04. Id = ½·200·1·0.04 = 4 µA.",
      "You want 100 µA, which is 25× that current, so W/L = 25 at the same overdrive. gm = 2·Id/Vov = 1 mS at that bias.",
      "Shorter channels do not follow the square. Velocity saturation makes Id closer to linear in Vov. This level is the hand calc you do before you open the .lib.",
    ],
    industry: "A 180 nm analog bias device is still close to this equation. A 5 nm logic transistor is not. NVIDIA and Intel standard cells are sized by the library, not by a square-law slider. Analog designers on those nodes still start here, then replace kp with a simulated gm/Id.",
    eval: (k) => {
      const vov = n(k, "vov", 0.2);
      const kp = n(k, "kp_uA", 200) * 1e-6;
      const wl = n(k, "wl", 1);
      const id = mosDrain(vov, kp, wl);
      const gm = vov > 0 ? (2 * id) / vov : 0;
      const pass = near(vov, 0.2, 0.08) && near(n(k, "kp_uA", 200), 200, 0.02) && near(id, 100e-6, 0.1);
      return {
        pass,
        hint: pass ? "100 µA at 200 mV overdrive. gm = 2·Id/Vov is the number the next levels spend." : "Keep Vov = 0.2 V and µCox = 200 µA/V². Id scales with W/L. The default device is 4 µA.",
        metrics: [
          { label: "Id", value: `${(id * 1e6).toFixed(2)} µA` },
          { label: "gm", value: `${(gm * 1e3).toFixed(3)} mS` },
          { label: "W/L", value: wl.toFixed(1) },
        ],
      };
    },
    curve: (k) =>
      sweep(0.5, 40, 28, (wl) => ({
        x: wl,
        y: mosDrain(n(k, "vov", 0.2), n(k, "kp_uA", 200) * 1e-6, wl) * 1e6,
      })),
  },
  {
    id: 5,
    title: "Inverter trip",
    aim: "Put the trip point within 30 mV of VDD/2. µn/µp is 2.5. You only get to change Wp/Wn.",
    symbol: "inv",
    axis: { x: "Wp/Wn", y: "Vm (V)" },
    knobs: [
      { id: "vdd", label: "VDD", unit: "V", min: 0.8, max: 1.8, step: 0.05 },
      { id: "kn_kp", label: "µn/µp", unit: "", min: 1, max: 4, step: 0.1 },
      { id: "wp_wn", label: "Wp/Wn", unit: "", min: 0.5, max: 8, step: 0.1 },
    ],
    defaults: { vdd: 1.8, kn_kp: 2.5, wp_wn: 1 },
    golden: { vdd: 1.8, kn_kp: 2.5, wp_wn: 2.5 },
    derivation: [
      "At the trip point both MOSFETs are saturated and |Idn| = |Idp|.",
      "Set r = sqrt(βn/βp). With equal drawn L, βn/βp = (µn/µp)·(Wn/Wp) = (µn/µp) / (Wp/Wn).",
      "Vm = (VDD − |Vtp| + Vtn·r) / (1 + r). Here Vtn = |Vtp| = 0.4 V.",
      "Worked point: r = 1 means βn = βp, so Vm = VDD/2 exactly when the thresholds match.",
      "µn/µp = 2.5 and Wp/Wn = 1 gives r = sqrt(2.5) ≈ 1.58, and Vm sits low. Make Wp/Wn = µn/µp so r = 1.",
    ],
    industry: "A standard-cell inverter in a 5 nm library is not ratioed this way for analog gain. It is ratioed so the rise and fall times meet the .lib timing arc, and so the cell is DRC-clean. The same equation still tells you why a minimum-P / minimum-N inverter trips below mid-rail, and why a pseudo-NMOS gate is a different animal.",
    eval: (k) => {
      const vdd = n(k, "vdd", 1.8);
      const kn = n(k, "kn_kp", 2.5);
      const wp = n(k, "wp_wn", 1);
      const vm = inverterTrip(vdd, 0.4, 0.4, kn, wp);
      const mid = vdd / 2;
      const pass = near(vdd, 1.8, 0.02) && near(kn, 2.5, 0.04) && Math.abs(vm - mid) <= 0.03;
      return {
        pass,
        hint: pass ? "Trip at mid-rail. βn = βp, so the PMOS is wider by µn/µp." : "Leave µn/µp at 2.5 and VDD at 1.8 V. Widen the PMOS until Vm is VDD/2.",
        metrics: [
          { label: "Vm", value: `${vm.toFixed(3)} V` },
          { label: "VDD/2", value: `${mid.toFixed(3)} V` },
          { label: "error", value: `${((vm - mid) * 1e3).toFixed(1)} mV` },
        ],
      };
    },
    curve: (k) =>
      sweep(0.5, 8, 28, (wp) => ({
        x: wp,
        y: inverterTrip(n(k, "vdd", 1.8), 0.4, 0.4, n(k, "kn_kp", 2.5), wp),
      })),
  },
  {
    id: 6,
    title: "Current mirror",
    aim: "Copy 20 µA to 80 µA ± 8%. Match Vds or the Early error eats the ratio.",
    symbol: "mirror",
    axis: { x: "ratio", y: "Iout (µA)" },
    knobs: [
      { id: "iin_uA", label: "Iref", unit: "µA", min: 5, max: 40, step: 1 },
      { id: "ratio", label: "(W/L)out / (W/L)ref", unit: "", min: 1, max: 8, step: 0.1 },
      { id: "va", label: "VA", unit: "V", min: 15, max: 80, step: 1 },
      { id: "vds_ref", label: "Vds ref", unit: "V", min: 0.2, max: 1.5, step: 0.05 },
      { id: "vds_out", label: "Vds out", unit: "V", min: 0.2, max: 1.5, step: 0.05 },
    ],
    defaults: { iin_uA: 20, ratio: 1, va: 40, vds_ref: 0.4, vds_out: 1.2 },
    golden: { iin_uA: 20, ratio: 4, va: 40, vds_ref: 0.6, vds_out: 0.6 },
    derivation: [
      "Two equal saturated MOSFETs with the same Vgs share the same current density. Iout/Iin = (W/L)out / (W/L)ref.",
      "Channel-length modulation adds a slope, the MOS cousin of Early: I ∝ 1 + Vds/VA.",
      "Iout = Iin · ratio · (1 + Vds,out/VA) / (1 + Vds,ref/VA).",
      "Worked point: ratio = 4, both Vds = 0.6 V. The Early terms cancel and Iout = 4·Iin.",
      "If the output sits at 1.2 V and the diode-connected reference sits at 0.4 V, a VA of 40 V is a several-percent systematic error. Cascode it or live with it.",
    ],
    industry: "A SRAM sense-amp and a SerDes tail share this cell. Matching is not the Early term. σ(ΔVt) goes as 1/sqrt(W·L), so a minimum-length mirror is a random-number generator. Real copies use long L, common-centroid, and dummy fingers. The ratio is drawn. The error is measured at the slow-hot corner.",
    eval: (k) => {
      const iin = n(k, "iin_uA", 20) * 1e-6;
      const ratio = n(k, "ratio", 1);
      const va = n(k, "va", 40);
      const vref = n(k, "vds_ref", 0.4);
      const vout = n(k, "vds_out", 1.2);
      const iout = mirrorCurrent(iin, ratio, va, vref, vout);
      const pass = near(iin, 20e-6, 0.02) && near(iout, 80e-6, 0.08);
      return {
        pass,
        hint: pass ? "80 µA copy. Equal Vds cancelled VA. The ratio did the rest." : "Iref wants to stay 20 µA. A ratio of 4 is the ideal copy. Then make the two Vds values equal.",
        metrics: [
          { label: "Iout", value: `${(iout * 1e6).toFixed(2)} µA` },
          { label: "ideal", value: `${(iin * ratio * 1e6).toFixed(2)} µA` },
          { label: "Early error", value: `${((iout / (iin * ratio) - 1) * 100).toFixed(1)} %` },
        ],
      };
    },
    curve: (k) =>
      sweep(1, 8, 28, (ratio) => ({
        x: ratio,
        y:
          mirrorCurrent(
            n(k, "iin_uA", 20) * 1e-6,
            ratio,
            n(k, "va", 40),
            n(k, "vds_ref", 0.4),
            n(k, "vds_out", 1.2),
          ) * 1e6,
      })),
  },
  {
    id: 7,
    title: "Diff pair",
    aim: "Set the gain to 20 V/V ± 15% with the tail at 40 µA and overdrive at 200 mV.",
    symbol: "diff",
    axis: { x: "Rd (kΩ)", y: "|Av|" },
    knobs: [
      { id: "itail_uA", label: "Tail", unit: "µA", min: 10, max: 200, step: 1 },
      { id: "vov", label: "Overdrive", unit: "V", min: 0.1, max: 0.4, step: 0.01 },
      { id: "rd_k", label: "Load Rd", unit: "kΩ", min: 1, max: 200, step: 1 },
    ],
    defaults: { itail_uA: 40, vov: 0.2, rd_k: 10 },
    golden: { itail_uA: 40, vov: 0.2, rd_k: 100 },
    derivation: [
      "A MOS diff pair with a tail Itail splits to Id = Itail/2 on each side when Vin is balanced.",
      "gm of one device is 2·Id/Vov = Itail/Vov. The single-ended gain is Av = gm·Rd.",
      "Worked point: Itail = 40 µA, Vov = 0.2 V. gm = 40 µA / 0.2 V = 200 µS.",
      "Av = 20 wants Rd = 20 / 200 µS = 100 kΩ. That resistor drops gm’s friend Id·Rd = 20 µA · 100 kΩ = 2 V. Headroom is the next problem, and this model does not police it.",
      "Differential gain to a differential load is twice the single-ended gain if both sides are read. This level reports the single-ended |gm·Rd|.",
    ],
    industry: "Input-pair mismatch is the offset of an op-amp and the decision error of a sense amplifier. A 1 mV offset into a gain of 20 is 20 mV at the output, which is a whole LSB of a small ADC. Auto-zero and chopping exist because this gain also gains up the offset. On a GPU PHY the same pair is the front end of a sampler, running from a much smaller Vov.",
    eval: (k) => {
      const itail = n(k, "itail_uA", 40) * 1e-6;
      const vov = n(k, "vov", 0.2);
      const rd = n(k, "rd_k", 10) * 1e3;
      const av = diffPairGain(itail, vov, rd);
      const gm = vov > 0 ? itail / vov : 0;
      const pass = near(n(k, "itail_uA", 40), 40, 0.03) && near(vov, 0.2, 0.08) && near(av, 20, 0.15);
      return {
        pass,
        hint: pass ? "Gain of 20. gm was fixed by the tail and the overdrive. Rd set Av." : "Leave the tail at 40 µA and overdrive at 0.2 V. Av = gm·Rd and gm = Itail/Vov.",
        metrics: [
          { label: "gm", value: `${(gm * 1e6).toFixed(1)} µS` },
          { label: "|Av|", value: av.toFixed(2) },
          { label: "Id·Rd", value: `${((itail / 2) * rd).toFixed(2)} V` },
        ],
      };
    },
    curve: (k) =>
      sweep(1, 200, 28, (rdK) => ({
        x: rdK,
        y: diffPairGain(n(k, "itail_uA", 40) * 1e-6, n(k, "vov", 0.2), rdK * 1e3),
      })),
  },
  {
    id: 8,
    title: "OTA and GBW",
    aim: "Hit 10 MHz ± 15% into 1 pF, with phase margin between 60° and 75°.",
    symbol: "ota",
    axis: { x: "gm (µS)", y: "GBW (MHz)" },
    knobs: [
      { id: "gm_uS", label: "gm", unit: "µS", min: 10, max: 400, step: 1 },
      { id: "cl_pF", label: "Load CL", unit: "pF", min: 0.2, max: 5, step: 0.1 },
      { id: "ratio", label: "fp2 / GBW", unit: "", min: 1.2, max: 8, step: 0.1 },
    ],
    defaults: { gm_uS: 20, cl_pF: 1, ratio: 2 },
    golden: { gm_uS: 63, cl_pF: 1, ratio: 3 },
    derivation: [
      "A single-stage OTA into a capacitor integrates. The unity-gain frequency is GBW = gm / (2π·CL).",
      "Worked point: gm = 63 µS, CL = 1 pF. 2π·1 pF ≈ 6.28 pF. GBW ≈ 63e-6 / 6.28e-12 ≈ 10.0 MHz.",
      "A second pole at fp2 adds phase lag atan(f/fp2) at the unity-gain frequency.",
      "If the first pole already contributes 90°, phase margin ≈ 90° − atan(GBW/fp2).",
      "Put fp2 at 3× GBW: atan(1/3) ≈ 18°, so PM ≈ 72°. Closer than 2× and you are under 65° and ringing. Farther and you paid for bandwidth you cannot use.",
    ],
    industry: "Miller compensation moves the dominant pole down and creates a right-half-plane zero that a series nulling resistor has to tame. A 10 MHz GBW op-amp is a student part. A 112 Gb/s SerDes CTLE is the same gm/C sentence at a different frequency, with inductors the square law never mentioned. PrimeTime does not compute this. AC analysis on the extracted netlist does.",
    eval: (k) => {
      const gm = n(k, "gm_uS", 20) * 1e-6;
      const cl = n(k, "cl_pF", 1) * 1e-12;
      const ratio = n(k, "ratio", 2);
      const gbw = unityGainHz(gm, cl);
      const pm = phaseMarginDeg(ratio);
      const pass = near(n(k, "cl_pF", 1), 1, 0.05) && near(gbw, 10e6, 0.15) && pm >= 60 && pm <= 75;
      return {
        pass,
        hint: pass ? "10 MHz into 1 pF, PM in the 60–75° band. That is a compensatable loop, not a foundry op-amp." : "CL stays 1 pF. GBW = gm/(2π·CL). Then set fp2 a few times above GBW so the lag is about 15–30°.",
        metrics: [
          { label: "GBW", value: `${(gbw / 1e6).toFixed(2)} MHz` },
          { label: "PM", value: `${pm.toFixed(1)} °` },
          { label: "fp2", value: `${((ratio * gbw) / 1e6).toFixed(1)} MHz` },
        ],
      };
    },
    curve: (k) =>
      sweep(10, 200, 28, (gm) => ({
        x: gm,
        y: unityGainHz(gm * 1e-6, n(k, "cl_pF", 1) * 1e-12) / 1e6,
      })),
  },
  {
    id: 9,
    title: "Bandgap",
    aim: "Cancel the tempco. |Vref(80 °C) − Vref(0 °C)| must be under 4 mV.",
    symbol: "bandgap",
    axis: { x: "K", y: "ΔV 0→80 (mV)" },
    knobs: [{ id: "k_mul", label: "K on Vt", unit: "", min: 8, max: 28, step: 0.1 }],
    defaults: { k_mul: 10 },
    golden: { k_mul: 17.6 },
    derivation: [
      "Vbe falls about 1.5 mV/°C. This model uses Vbe(T) = 0.70 − 0.0015·(T − 27), T in °C.",
      "Vt = kT/q rises about +0.085 mV/°C. A gain K in front of Vt can cancel the Vbe slope.",
      "K ≈ 1.5 / 0.085 ≈ 17.6. Then Vref = Vbe + K·Vt sits near 1.15 V and barely moves from 0 °C to 80 °C.",
      "Worked point: K = 10 is too small. The Vbe drop still wins and the reference falls as the chip warms up.",
      "Curvature (T·ln T in the real Vbe) is not in this model. A production bandgap trims K and often adds a second-order term.",
    ],
    industry: "Brokaw’s cell makes K·Vt from ΔVbe of two different current densities, which is PTAT and ratioed by resistors. A 1.2 V bandgap cannot bias a 0.5 V core directly. Sub-1 V references change the topology. Every phone SoC has one of these, trimmed at probe, because an untrimmed 1% reference is a dead battery gauge.",
    eval: (k) => {
      const mul = n(k, "k_mul", 10);
      const v0 = bandgap(0, mul);
      const v27 = bandgap(27, mul);
      const v80 = bandgap(80, mul);
      const delta = v80 - v0;
      const pass = Math.abs(delta) < 0.004;
      return {
        pass,
        hint: pass ? "Tempco cancelled across 0 °C to 80 °C. K·Vt rose as fast as Vbe fell." : "dVbe/dT is −1.5 mV/°C and dVt/dT is about +0.085 mV/°C. K is the ratio of those slopes.",
        metrics: [
          { label: "Vref(27)", value: `${v27.toFixed(3)} V` },
          { label: "Vbe(27)", value: `${vbe(27).toFixed(3)} V` },
          { label: "Δ 0→80", value: `${(delta * 1e3).toFixed(2)} mV` },
        ],
      };
    },
    curve: (k) =>
      sweep(8, 28, 28, (mul) => ({
        x: mul,
        y: (bandgap(80, mul) - bandgap(0, mul)) * 1e3,
      })),
  },
  {
    id: 10,
    title: "Matching, then signoff",
    aim: "Size the input pair so σ(Vt) ≤ 0.5 mV. Avt is 5 mV·µm. Then take a real RTL block to GDS.",
    symbol: "pair",
    axis: { x: "W (µm)", y: "σVt (mV)" },
    knobs: [
      { id: "w_um", label: "Width", unit: "µm", min: 0.5, max: 40, step: 0.5 },
      { id: "l_um", label: "Length", unit: "µm", min: 0.18, max: 8, step: 0.02 },
    ],
    defaults: { w_um: 1, l_um: 0.5 },
    golden: { w_um: 20, l_um: 5 },
    derivation: [
      "Pelgrom: the random Vt mismatch of a pair scales as σ(ΔVt) = Avt / sqrt(W·L). Bigger devices match better. Slowly.",
      "This bench uses Avt = 5 mV·µm, a teaching number in the neighborhood of an older CMOS node, not a PDK.",
      "Worked point: W = 1 µm, L = 0.5 µm, area = 0.5 µm², sqrt = 0.707, σ ≈ 7.1 mV. A diff pair will miss by millivolts.",
      "σ ≤ 0.5 mV wants sqrt(W·L) ≥ 5/0.5 = 10, so W·L ≥ 100 µm². W = 20 µm and L = 5 µm is one legal device. It is also a large capacitor.",
      "Digital signoff of a counter is a different stack: RTL → event-queue sim → unit-delay STA → routed GDS. Open the scratch counter in Labs and walk Spec through GDS. Download the pack. That file is yours.",
    ],
    industry: "DRC, LVS, and antenna checks are the layout signoff. STA with extracted parasitics is the timing signoff. A matched pair that is electrically correct and DRC-dirty does not tape out. Calibre and Pegasus are the industrial tools. Wafer’s GDS writer dumps teaching polygons for the digital netlist. It will not pass a foundry deck, and it will not extract this analog pair.",
    eval: (k) => {
      const w = n(k, "w_um", 1);
      const l = n(k, "l_um", 0.5);
      const sig = sigmaVtMv(5, w, l);
      const pass = sig <= 0.5;
      return {
        pass,
        hint: pass
          ? "σ ≤ 0.5 mV. Open scratch in Labs, elaborate, and run the flow through GDS. Pack downloads the files."
          : "σ = 5 / sqrt(W·L) mV. You need W·L of at least 100 µm².",
        metrics: [
          { label: "σ(Vt)", value: `${sig.toFixed(3)} mV` },
          { label: "area", value: `${(w * l).toFixed(1)} µm²` },
          { label: "3σ", value: `${(3 * sig).toFixed(2)} mV` },
        ],
      };
    },
    curve: (k) =>
      sweep(0.5, 40, 28, (w) => ({
        x: w,
        y: sigmaVtMv(5, w, n(k, "l_um", 0.5)),
      })),
  },
];

export function levelById(id: number): Level {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[0]!;
}

export function textbookMarkdown(): string {
  const head = `# Wafer analog lab

These notes are original teaching text for the Analog workspace in Wafer.
They are not a reproduction of Hans Camenzind, *Designing Analog Chips* (2005).
That book is copyrighted. The copyright page forbids republishing any part of it.
If you want his prose and figures, use the edition the author made available.
This lab uses the same public physics: Shockley, Ohm, Early, the long-channel
square law, a two-pole phase estimate, and Pelgrom matching.

Nothing here is SPICE, a PDK, or a foundry signoff.

## How a project goes from a blank file to a download

1. Analog, levels 1 to 10. Each level is a derivation, a curve, and a number you have to hit.
2. Labs, design **Scratch**. Replace the counter with your own Verilog. Elaborate, Step, Run.
3. The flow bar is Spec, RTL, Sim, Lint, SDC, Synth, Place-and-route, GDS.
   Sim is the event queue. Later stages are a teaching mapper: gates, exclusive tracks,
   unit-delay slack, a DEF, and a binary GDSII stream. Not OpenROAD. Not a foundry deck.
4. **Pack** downloads \`rtl.v\`, the structural netlist, placed and routed DEF, a timing note,
   \`design.gds\`, and your analog readings.

## Levels

`;
  const body = LEVELS.map((l) => {
    const steps = l.derivation.map((s) => `- ${s}`).join("\n");
    return `## Level ${l.id} — ${l.title}

**Aim.** ${l.aim}

### Derivation

${steps}

### On a real chip

${l.industry}
`;
  }).join("\n");
  return `${head}${body}\n${glossaryMarkdown()}`;
}
