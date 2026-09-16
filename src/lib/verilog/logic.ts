/** 4-state vector: `value` holds 0/1, `xz` marks unknown (X) or Z bits. */
export class Logic {
  readonly width: number;
  readonly value: bigint;
  readonly xz: bigint;

  constructor(width: number, value: bigint = 0n, xz: bigint = 0n) {
    const w = Math.max(1, width | 0);
    const mask = (1n << BigInt(w)) - 1n;
    this.width = w;
    this.value = value & mask;
    this.xz = xz & mask;
  }

  static zeros(width: number): Logic {
    return new Logic(width, 0n, 0n);
  }

  static ones(width: number): Logic {
    const w = Math.max(1, width | 0);
    return new Logic(w, (1n << BigInt(w)) - 1n, 0n);
  }

  static x(width: number): Logic {
    const w = Math.max(1, width | 0);
    const mask = (1n << BigInt(w)) - 1n;
    return new Logic(w, 0n, mask);
  }

  static fromBigInt(width: number, value: bigint): Logic {
    return new Logic(width, value, 0n);
  }

  static fromInt(width: number, n: number): Logic {
    return new Logic(width, BigInt(n >>> 0), 0n);
  }

  get mask(): bigint {
    return (1n << BigInt(this.width)) - 1n;
  }

  get hasX(): boolean {
    return this.xz !== 0n;
  }

  isZero(): boolean {
    if (this.xz) return false;
    return this.value === 0n;
  }

  toInt(): number | null {
    if (this.xz) return null;
    const v = this.value & this.mask;
    if (v > BigInt(Number.MAX_SAFE_INTEGER)) return null;
    return Number(v);
  }

  toBigInt(): bigint | null {
    if (this.xz) return null;
    return this.value & this.mask;
  }

  bit(i: number): 0 | 1 | "x" {
    if (i < 0 || i >= this.width) return 0;
    const b = 1n << BigInt(i);
    if (this.xz & b) return "x";
    return this.value & b ? 1 : 0;
  }

  toHex(): string {
    const nibbles = Math.max(1, Math.ceil(this.width / 4));
    if (!this.xz) {
      return this.value.toString(16).toUpperCase().padStart(nibbles, "0");
    }
    let out = "";
    for (let n = nibbles - 1; n >= 0; n--) {
      let xv = 0;
      let kn = 0;
      for (let b = 0; b < 4; b++) {
        const i = n * 4 + b;
        if (i >= this.width) continue;
        const bit = 1n << BigInt(i);
        if (this.xz & bit) xv = 1;
        else if (this.value & bit) kn |= 1 << b;
      }
      out += xv ? "X" : kn.toString(16).toUpperCase();
    }
    return out;
  }

  toBin(): string {
    let s = "";
    for (let i = this.width - 1; i >= 0; i--) {
      const b = this.bit(i);
      s += b === "x" ? "x" : String(b);
    }
    return s;
  }

  toDisplay(): string {
    if (this.width === 1) {
      const b = this.bit(0);
      return b === "x" ? "X" : String(b);
    }
    return `${this.width}'h${this.toHex()}`;
  }

  resize(width: number): Logic {
    if (width === this.width) return this;
    if (width < this.width) {
      const mask = (1n << BigInt(width)) - 1n;
      return new Logic(width, this.value & mask, this.xz & mask);
    }
    return new Logic(width, this.value, this.xz);
  }

  not(): Logic {
    return new Logic(this.width, ~this.value, this.xz);
  }

  and(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    const a = this.resize(w);
    const b = o.resize(w);
    // IEEE-ish: 0 & X = 0; 1 & X = X
    const xz = (a.xz | b.xz) & ~(~a.value & ~a.xz) & ~(~b.value & ~b.xz);
    return new Logic(w, a.value & b.value, xz);
  }

  or(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    const a = this.resize(w);
    const b = o.resize(w);
    const xz = (a.xz | b.xz) & ~(a.value & ~a.xz) & ~(b.value & ~b.xz);
    return new Logic(w, a.value | b.value, xz);
  }

  xor(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    const a = this.resize(w);
    const b = o.resize(w);
    return new Logic(w, a.value ^ b.value, a.xz | b.xz);
  }

  add(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    if (this.resize(w).hasX || o.resize(w).hasX) return Logic.x(w);
    return new Logic(w, this.value + o.value);
  }

  sub(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    if (this.resize(w).hasX || o.resize(w).hasX) return Logic.x(w);
    return new Logic(w, this.value - o.value);
  }

  mul(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    if (this.resize(w).hasX || o.resize(w).hasX) return Logic.x(w);
    return new Logic(w, this.value * o.value);
  }

  shl(amt: Logic): Logic {
    if (amt.hasX) return Logic.x(this.width);
    const n = Number(amt.value & 0xffn);
    return new Logic(this.width, this.value << BigInt(n), this.xz << BigInt(n));
  }

  shr(amt: Logic): Logic {
    if (amt.hasX) return Logic.x(this.width);
    const n = Number(amt.value & 0xffn);
    return new Logic(this.width, this.value >> BigInt(n), this.xz >> BigInt(n));
  }

  ashr(amt: Logic): Logic {
    if (amt.hasX) return Logic.x(this.width);
    const n = Math.min(this.width, Number(amt.value & 0xffn));
    if (n <= 0) return new Logic(this.width, this.value, this.xz);
    const shifted = this.value >> BigInt(n);
    const xz = this.xz >> BigInt(n);
    const sign = (this.value >> BigInt(this.width - 1)) & 1n;
    if (sign) {
      const fill = ((1n << BigInt(n)) - 1n) << BigInt(this.width - n);
      return new Logic(this.width, shifted | fill, xz);
    }
    return new Logic(this.width, shifted, xz);
  }

  eq(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    const a = this.resize(w);
    const b = o.resize(w);
    if (a.hasX || b.hasX) return Logic.x(1);
    return new Logic(1, a.value === b.value ? 1n : 0n);
  }

  neq(o: Logic): Logic {
    const e = this.eq(o);
    if (e.hasX) return Logic.x(1);
    return new Logic(1, e.value ? 0n : 1n);
  }

  lt(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    const a = this.resize(w);
    const b = o.resize(w);
    if (a.hasX || b.hasX) return Logic.x(1);
    return new Logic(1, a.value < b.value ? 1n : 0n);
  }

  le(o: Logic): Logic {
    const w = Math.max(this.width, o.width);
    const a = this.resize(w);
    const b = o.resize(w);
    if (a.hasX || b.hasX) return Logic.x(1);
    return new Logic(1, a.value <= b.value ? 1n : 0n);
  }

  gt(o: Logic): Logic {
    return o.lt(this);
  }

  ge(o: Logic): Logic {
    return o.le(this);
  }

  land(o: Logic): Logic {
    const a = this.truth();
    const b = o.truth();
    if (a.hasX || b.hasX) {
      if (!a.hasX && a.value === 0n) return Logic.zeros(1);
      if (!b.hasX && b.value === 0n) return Logic.zeros(1);
      return Logic.x(1);
    }
    return new Logic(1, a.value & b.value);
  }

  lor(o: Logic): Logic {
    const a = this.truth();
    const b = o.truth();
    if (a.hasX || b.hasX) {
      if (!a.hasX && a.value === 1n) return Logic.ones(1);
      if (!b.hasX && b.value === 1n) return Logic.ones(1);
      return Logic.x(1);
    }
    return new Logic(1, a.value | b.value);
  }

  truth(): Logic {
    if (this.hasX) return Logic.x(1);
    return new Logic(1, this.value === 0n ? 0n : 1n);
  }

  lnot(): Logic {
    const t = this.truth();
    if (t.hasX) return Logic.x(1);
    return new Logic(1, t.value ? 0n : 1n);
  }

  reduceAnd(): Logic {
    if (this.hasX) return Logic.x(1);
    return new Logic(1, this.value === this.mask ? 1n : 0n);
  }

  reduceOr(): Logic {
    if (this.hasX && this.value === 0n) return Logic.x(1);
    if (this.value !== 0n) return Logic.ones(1);
    if (this.hasX) return Logic.x(1);
    return Logic.zeros(1);
  }

  reduceXor(): Logic {
    if (this.hasX) return Logic.x(1);
    let v = this.value;
    let p = 0n;
    while (v) {
      p ^= v & 1n;
      v >>= 1n;
    }
    return new Logic(1, p);
  }

  slice(msb: number, lsb: number): Logic {
    if (msb < lsb) {
      const t = msb;
      msb = lsb;
      lsb = t;
    }
    const w = msb - lsb + 1;
    return new Logic(w, this.value >> BigInt(lsb), this.xz >> BigInt(lsb));
  }

  bitSelect(i: number): Logic {
    return this.slice(i, i);
  }

  concat(parts: Logic[]): Logic {
    let w = 0;
    for (const p of parts) w += p.width;
    let value = 0n;
    let xz = 0n;
    let shift = 0n;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]!;
      value |= p.value << shift;
      xz |= p.xz << shift;
      shift += BigInt(p.width);
    }
    return new Logic(w, value, xz);
  }

  static concat(parts: Logic[]): Logic {
    return Logic.zeros(1).concat(parts);
  }

  static replicate(count: number, expr: Logic): Logic {
    const n = Math.max(0, count | 0);
    const parts: Logic[] = [];
    for (let i = 0; i < n; i++) parts.push(expr);
    if (!parts.length) return Logic.zeros(1);
    return Logic.concat(parts);
  }

  withBit(i: number, src: Logic): Logic {
    if (i < 0 || i >= this.width) return this;
    const b = 1n << BigInt(i);
    const bit = src.resize(1);
    let value = this.value;
    let xz = this.xz;
    if (bit.hasX) {
      xz |= b;
      value &= ~b;
    } else {
      xz &= ~b;
      if (bit.value & 1n) value |= b;
      else value &= ~b;
    }
    return new Logic(this.width, value, xz);
  }

  withSlice(msb: number, lsb: number, src: Logic): Logic {
    if (msb < lsb) {
      const t = msb;
      msb = lsb;
      lsb = t;
    }
    const w = msb - lsb + 1;
    const s = src.resize(w);
    const mask = ((1n << BigInt(w)) - 1n) << BigInt(lsb);
    const value = (this.value & ~mask) | ((s.value << BigInt(lsb)) & mask);
    const xz = (this.xz & ~mask) | ((s.xz << BigInt(lsb)) & mask);
    return new Logic(this.width, value, xz);
  }

  equalsBits(o: Logic): boolean {
    return this.width === o.width && this.value === o.value && this.xz === o.xz;
  }
}
