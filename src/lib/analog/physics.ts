/** Teaching device equations. Not a foundry model and not SPICE. */

const K_BOLTZ = 1.380649e-23;
const Q_ELECTRON = 1.602176634e-19;

export function thermalVoltage(celsius: number): number {
  return (K_BOLTZ * (celsius + 273.15)) / Q_ELECTRON;
}

/** Shockley: Vd = n·Vt·ln(I/Is + 1). Currents in amperes. */
export function diodeVoltage(iAmp: number, isAmp: number, n: number, celsius: number): number {
  const ratio = Math.max(iAmp, 0) / Math.max(isAmp, 1e-30);
  return n * thermalVoltage(celsius) * Math.log(ratio + 1);
}

/** Ic = β·Ib·(1 + Vce/VA). Early effect, forward active. */
export function bjtCollector(ib: number, beta: number, va: number, vce: number): number {
  return beta * ib * (1 + vce / Math.max(va, 1e-9));
}

/** Square law, saturation, λ = 0. kp is µCox in A/V². */
export function mosDrain(vov: number, kp: number, wl: number): number {
  if (vov <= 0 || wl <= 0 || kp <= 0) return 0;
  return 0.5 * kp * wl * vov * vov;
}

/**
 * CMOS inverter trip, both devices in saturation.
 * r = sqrt(βn/βp) = sqrt( (µn/µp) / (Wp/Wn) ) with equal L.
 * Vm = (VDD − |Vtp| + Vtn·r) / (1 + r).
 */
export function inverterTrip(vdd: number, vtn: number, vtpAbs: number, knOverKp: number, wpOverWn: number): number {
  const r = Math.sqrt(Math.max(knOverKp, 1e-9) / Math.max(wpOverWn, 1e-9));
  return (vdd - vtpAbs + vtn * r) / (1 + r);
}

/** MOS mirror with channel-length modulation. Ratio is (W/L)out / (W/L)ref. */
export function mirrorCurrent(iin: number, ratio: number, va: number, vdsRef: number, vdsOut: number): number {
  const lift = (vds: number) => 1 + vds / Math.max(va, 1e-9);
  return iin * ratio * (lift(vdsOut) / lift(vdsRef));
}

/** Diff-pair small-signal gain. gm = 2·(Itail/2)/Vov = Itail/Vov. Av = gm·Rd. */
export function diffPairGain(itail: number, vov: number, rd: number): number {
  if (vov <= 0) return 0;
  const gm = itail / vov;
  return gm * rd;
}

/** Unity-gain frequency of a single-pole OTA, Hz. gm in S, CL in F. */
export function unityGainHz(gm: number, cl: number): number {
  return gm / (2 * Math.PI * Math.max(cl, 1e-18));
}

/** Two-pole sketch: dominant pole already contributes 90°. Second pole at `ratio` × GBW. */
export function phaseMarginDeg(poleRatio: number): number {
  return 90 - (Math.atan(1 / Math.max(poleRatio, 1e-6)) * 180) / Math.PI;
}

/** Vbe(T) = 0.70 − 1.5 mV/°C · (T − 27). Educational, not a Gummel-Poon fit. */
export function vbe(celsius: number): number {
  return 0.7 - 0.0015 * (celsius - 27);
}

/** Vref = Vbe + K·Vt. K ≈ 17.6 cancels a −1.5 mV/°C Vbe slope. */
export function bandgap(celsius: number, kMul: number): number {
  return vbe(celsius) + kMul * thermalVoltage(celsius);
}

/** Pelgrom: σ(ΔVt) = Avt / sqrt(W·L). Avt in mV·µm, W and L in µm, result in mV. */
export function sigmaVtMv(avt: number, wUm: number, lUm: number): number {
  return avt / Math.sqrt(Math.max(wUm * lUm, 1e-12));
}
