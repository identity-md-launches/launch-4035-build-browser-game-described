// Small maths shared by the whole game: repeatable random numbers, noise and easing.

/** A repeatable random number generator, so the wall is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (x: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, x));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (lo: number, hi: number, x: number): number => {
  const t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Frame-rate independent easing toward a value: how much of the way to go this step. */
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);

/** How much of the grass and moss is drawn at each quality setting. */
export const DENSITY: Record<'low' | 'medium' | 'high', number> = { low: 0.42, medium: 0.72, high: 1 };

/** A square of tiling fractal noise that can be read at any point. */
export class Noise {
  readonly data: Float32Array;

  constructor(readonly size: number, basePeriod: number, octaves: number, seed: number) {
    const out = new Float32Array(size * size);
    const rand = makeRng(seed);
    let amp = 0.5;
    let total = 0;
    let period = basePeriod;
    for (let o = 0; o < octaves; o += 1) {
      const lattice = new Float32Array(period * period);
      for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
      const cell = size / period;
      for (let y = 0; y < size; y += 1) {
        const y0 = Math.floor(y / cell) % period;
        const y1 = (y0 + 1) % period;
        let ty = y / cell - Math.floor(y / cell);
        ty = ty * ty * (3 - 2 * ty);
        for (let x = 0; x < size; x += 1) {
          const x0 = Math.floor(x / cell) % period;
          const x1 = (x0 + 1) % period;
          let tx = x / cell - Math.floor(x / cell);
          tx = tx * tx * (3 - 2 * tx);
          const a = lattice[y0 * period + x0];
          const b = lattice[y0 * period + x1];
          const c = lattice[y1 * period + x0];
          const d = lattice[y1 * period + x1];
          out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
        }
      }
      total += amp;
      amp *= 0.5;
      period *= 2;
    }
    let lo = 1e9;
    let hi = -1e9;
    for (let i = 0; i < out.length; i += 1) { out[i] /= total; lo = Math.min(lo, out[i]); hi = Math.max(hi, out[i]); }
    for (let i = 0; i < out.length; i += 1) out[i] = (out[i] - lo) / (hi - lo);
    this.data = out;
  }

  /** The value at a point, 0 to 1. The noise repeats every 1. */
  at(u: number, v: number): number {
    const n = this.size;
    const x = (u - Math.floor(u)) * n;
    const y = (v - Math.floor(v)) * n;
    const x0 = Math.floor(x) % n;
    const y0 = Math.floor(y) % n;
    const x1 = (x0 + 1) % n;
    const y1 = (y0 + 1) % n;
    const tx = x - Math.floor(x);
    const ty = y - Math.floor(y);
    const d = this.data;
    const a = d[y0 * n + x0];
    const b = d[y0 * n + x1];
    const c = d[y1 * n + x0];
    const e = d[y1 * n + x1];
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + e) * tx * ty;
  }
}
