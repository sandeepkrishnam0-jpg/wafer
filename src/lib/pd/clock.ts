/** Teaching clock math. Period is in nanoseconds. Not a foundry timer. */

export function mhzOf(periodNs: number): number {
  if (!Number.isFinite(periodNs) || periodNs <= 0) return 0;
  return Math.round((1000 / periodNs) * 10) / 10;
}

export function periodForMhz(mhz: number): number {
  if (!Number.isFinite(mhz) || mhz <= 0) return 0;
  return Math.round((1000 / mhz) * 10) / 10;
}
