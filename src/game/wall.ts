// The old dry-stone wall: its shape, its stones, and where things are on it.
//
// A place on the wall is (x, v): x runs along it, v is the distance walked from
// the foot, up the front, round the shoulder and across the top. The same
// numbers place the player, the snail, the moss and the drips.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, lerp, makeRng, Noise, smooth } from './util';

export const SPAN = 26; // the wall is built from -SPAN to SPAN
export const REACH = 22.4; // and can be lived on between -REACH and REACH
export const V_SPAN = 12; // the most v there is on the front and the top together
const SHOULDER = 0.45;
const TOP_WIDTH = 2.1;
const LEAN = 0.05;

export interface Place { x: number; v: number }
export const START: Place = { x: -18.4, v: 1.7 };
export const HOLLOWS: Place[] = [{ x: -5.4, v: 3.5 }, { x: 5.0, v: 2.5 }, { x: 16.6, v: 3.4 }];

/** How high the wall stands at x. It has slumped near x = 9.5. */
export function heightAt(x: number): number {
  const slump = Math.exp(-Math.pow((x - 9.5) / 2.7, 2));
  return 6.5 + 0.28 * Math.sin(x * 0.4) + 0.18 * Math.sin(x * 1.1 + 1) - 2.7 * slump;
}

/** The farthest v that can be reached at x: the back edge of the top. */
export function farthest(x: number): number {
  return heightAt(x) - SHOULDER + SHOULDER * Math.PI / 2 + TOP_WIDTH - 0.25;
}

/** 0 on the front, 1 on the top. */
export function topness(x: number, v: number): number {
  return smooth(-0.3, SHOULDER * 1.9, v - (heightAt(x) - SHOULDER));
}

const front = (x: number): number => 0.8 * Math.sin(x * 0.11);

/** The smooth wall under the stones. */
function base(x: number, v: number, p: THREE.Vector3, n: THREE.Vector3): void {
  const high = heightAt(x);
  const a = high - SHOULDER;
  const quarter = SHOULDER * Math.PI / 2;
  const zf = front(x);
  const zs = zf - LEAN * a - SHOULDER;
  if (v <= a) {
    p.set(x, v, zf - LEAN * v);
    n.set(0, LEAN, 1);
  } else if (v <= a + quarter) {
    const th = (v - a) / SHOULDER;
    p.set(x, a + SHOULDER * Math.sin(th), zs + SHOULDER * Math.cos(th));
    n.set(0, Math.sin(th), Math.cos(th));
  } else if (v <= a + quarter + TOP_WIDTH) {
    p.set(x, high, zs - (v - a - quarter));
    n.set(0, 1, 0);
  } else if (v <= a + quarter * 2 + TOP_WIDTH) {
    const th = (v - a - quarter - TOP_WIDTH) / SHOULDER;
    p.set(x, a + SHOULDER * Math.cos(th), zs - TOP_WIDTH - SHOULDER * Math.sin(th));
    n.set(0, Math.cos(th), -Math.sin(th));
  } else {
    p.set(x, Math.max(-0.5, a - (v - a - quarter * 2 - TOP_WIDTH)), zs - TOP_WIDTH - SHOULDER);
    n.set(0, 0, -1);
  }
  const slopeZ = 0.088 * Math.cos(x * 0.11);
  const slopeY = (heightAt(x + 0.05) - heightAt(x - 0.05)) * 10;
  n.x = -slopeZ * n.z - slopeY * n.y;
  n.normalize();
}

/** Whether a point is in the wall, or close enough to it for the camera to be blocked. */
export function blocked(p: THREE.Vector3, clear: number): boolean {
  const high = heightAt(p.x);
  if (Math.abs(p.x) > SPAN || p.y > high + clear) return false;
  const face = front(p.x) - LEAN * Math.max(0, p.y);
  return p.z < face + clear && p.z > front(p.x) - LEAN * high - SHOULDER * 2 - TOP_WIDTH - clear;
}

const CELL = 0.0625;
const GW = Math.round((SPAN * 2) / CELL) + 1;
const GH = Math.round(V_SPAN / CELL) + 1;

interface Stone { x0: number; x1: number; depth: number; tiltX: number; tiltV: number; split: number; r: number; g: number; b: number }

const TONES: number[][] = [[0.60, 0.58, 0.54], [0.52, 0.52, 0.52], [0.66, 0.60, 0.50], [0.56, 0.50, 0.44], [0.47, 0.50, 0.52], [0.70, 0.67, 0.60], [0.58, 0.49, 0.41]];

export class Wall {
  /** How far each point of the stone stands out from the smooth wall. */
  private readonly relief = new Float32Array(GW * GH);
  /** The same, softened, for things that rest on it. */
  private readonly soft = new Float32Array(GW * GH);
  private readonly tint = new Float32Array(GW * GH * 3);
  private readonly p = new THREE.Vector3();
  private readonly q = new THREE.Vector3();
  private readonly m = new THREE.Vector3();

  constructor(seed: number) {
    this.layStones(seed);
  }

  private layStones(seed: number): void {
    const rand = makeRng(seed);
    const warp = new Noise(256, 6, 4, seed + 1);
    const rough = new Noise(256, 14, 4, seed + 2);
    const crust = new Noise(256, 5, 5, seed + 3);
    const rows: number[] = [-0.3];
    while (rows[rows.length - 1] < V_SPAN + 1) rows.push(rows[rows.length - 1] + 0.62 + rand() * 0.62);
    const courses: Stone[][] = rows.map(() => {
      const list: Stone[] = [];
      let x = -SPAN - 1 - rand();
      while (x < SPAN + 1) {
        const wide = 0.75 + rand() * rand() * 2.3 + rand() * 0.35;
        const tone = TONES[Math.floor(rand() * TONES.length)];
        const k = 0.78 + rand() * 0.42;
        list.push({
          x0: x, x1: x + wide, depth: rand() * 0.24, tiltX: (rand() - 0.5) * 0.24, tiltV: (rand() - 0.5) * 0.3,
          split: wide < 1.25 && rand() < 0.42 ? 0.35 + rand() * 0.3 : 0, r: tone[0] * k, g: tone[1] * k, b: tone[2] * k,
        });
        x += wide;
      }
      return list;
    });
    for (let j = 0; j < GH; j += 1) {
      const v = j * CELL;
      for (let i = 0; i < GW; i += 1) {
        const x = i * CELL - SPAN;
        const wx = x + (warp.at(x * 0.09, v * 0.09) - 0.5) * 0.7;
        const wv = v + (warp.at(x * 0.07 + 0.4, v * 0.07 + 0.3) - 0.5) * 0.75;
        let c = 0;
        while (c < rows.length - 2 && rows[c + 1] < wv) c += 1;
        const course = courses[c];
        let lo = 0;
        let hi = course.length - 1;
        while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (course[mid].x0 <= wx) lo = mid; else hi = mid - 1; }
        const s = course[lo];
        let v0 = rows[c];
        let v1 = rows[c + 1];
        let shade = 1;
        let lean = s.tiltV;
        if (s.split > 0) {
          const cut = lerp(v0, v1, s.split);
          if (wv < cut) v1 = cut; else { v0 = cut; shade = 0.86; lean = -lean; }
        }
        const dx = Math.min(wx - s.x0, s.x1 - wx);
        const dv = Math.min(wv - v0, v1 - wv);
        const round = 0.2;
        const e = dx < round && dv < round ? round - Math.hypot(round - dx, round - dv) : Math.min(dx, dv);
        const t = clamp((e - 0.015) / 0.19, 0, 1);
        const swell = Math.sqrt(1 - (1 - t) * (1 - t));
        const n = rough.at(x * 0.16, v * 0.16);
        const face = s.depth + s.tiltX * ((wx - s.x0) / (s.x1 - s.x0) - 0.5) + lean * ((wv - v0) / (v1 - v0) - 0.5) + (n - 0.5) * 0.17;
        let out = lerp(-0.24, face, swell);
        let light = lerp(0.2, 1, Math.pow(t, 0.7)) * shade * (0.82 + n * 0.36);
        for (const h of HOLLOWS) {
          const d = Math.pow(Math.abs((x - h.x) / 0.95), 3) + Math.pow(Math.abs((v - h.v) / 0.72), 3);
          const k = 1 - smooth(0.55, 1.15, d);
          out = lerp(out, -0.95 + (n - 0.5) * 0.12, k);
          light = lerp(light, 0.42, k);
        }
        const at = j * GW + i;
        this.relief[at] = out;
        const yellow = smooth(0.72, 0.8, crust.at(x * 0.11, v * 0.11)) * swell * 0.8;
        const damp = smooth(1.6, 0, v) * 0.35;
        this.tint[at * 3] = lerp(s.r * light, 0.62, yellow) * (1 - damp);
        this.tint[at * 3 + 1] = lerp(s.g * light, 0.5, yellow) * (1 - damp * 0.85);
        this.tint[at * 3 + 2] = lerp(s.b * light, 0.16, yellow) * (1 - damp);
      }
    }
    // Soften in both directions.
    const mid = new Float32Array(GW * GH);
    const reach = 4;
    for (let j = 0; j < GH; j += 1) {
      for (let i = 0; i < GW; i += 1) {
        let sum = 0;
        for (let k = -reach; k <= reach; k += 1) sum += this.relief[j * GW + clamp(i + k, 0, GW - 1)];
        mid[j * GW + i] = sum / (reach * 2 + 1);
      }
    }
    for (let j = 0; j < GH; j += 1) {
      for (let i = 0; i < GW; i += 1) {
        let sum = 0;
        for (let k = -reach; k <= reach; k += 1) sum += mid[clamp(j + k, 0, GH - 1) * GW + i];
        this.soft[j * GW + i] = sum / (reach * 2 + 1);
      }
    }
  }

  private read(grid: Float32Array, x: number, v: number): number {
    const gx = clamp((x + SPAN) / CELL, 0, GW - 1.001);
    const gy = clamp(v / CELL, 0, GH - 1.001);
    const i = Math.floor(gx);
    const j = Math.floor(gy);
    const tx = gx - i;
    const ty = gy - j;
    const o = j * GW + i;
    return lerp(lerp(grid[o], grid[o + 1], tx), lerp(grid[o + GW], grid[o + GW + 1], tx), ty);
  }

  /** The point on the stone at (x, v), and which way it faces. */
  stoneAt(x: number, v: number, point: THREE.Vector3, normal: THREE.Vector3): void {
    this.sample(this.relief, 0.07, x, v, point, normal);
  }

  /** The same for something with some size to it, which bridges the gaps between stones. */
  restAt(x: number, v: number, point: THREE.Vector3, normal: THREE.Vector3): void {
    this.sample(this.soft, 0.16, x, v, point, normal);
  }

  private sample(grid: Float32Array, step: number, x: number, v: number, point: THREE.Vector3, normal: THREE.Vector3): void {
    const { p, q, m } = this;
    base(x + step, v, p, m); p.addScaledVector(m, this.read(grid, x + step, v));
    base(x - step, v, q, m); q.addScaledVector(m, this.read(grid, x - step, v));
    const ax = p.x - q.x; const ay = p.y - q.y; const az = p.z - q.z;
    base(x, v + step, p, m); p.addScaledVector(m, this.read(grid, x, v + step));
    base(x, v - step, q, m); q.addScaledVector(m, this.read(grid, x, v - step));
    const bx = p.x - q.x; const by = p.y - q.y; const bz = p.z - q.z;
    normal.set(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx).normalize();
    base(x, v, point, m);
    point.addScaledVector(m, this.read(grid, x, v));
  }

  /** The wall as meshes, cut into lengths so that what is out of view is not drawn. */
  build(kit: Kit, material: THREE.Material): THREE.Group {
    const group = new THREE.Group();
    const step = kit.quality === 'low' ? 0.13 : 0.0867;
    const rows: number[] = [];
    for (let v = 0; v < 10.4; v += step) rows.push(v);
    for (let v = 10.4; v < 17; v += 0.55) rows.push(v);
    const pieces = 8;
    const cols = Math.round((SPAN * 2) / pieces / step);
    const point = new THREE.Vector3();
    const normal = new THREE.Vector3();
    for (let piece = 0; piece < pieces; piece += 1) {
      const count = (cols + 1) * rows.length;
      const position = new Float32Array(count * 3);
      const normals = new Float32Array(count * 3);
      const colour = new Float32Array(count * 3);
      const uv = new Float32Array(count * 2);
      const field = new Float32Array(count * 2);
      const index: number[] = [];
      let o = 0;
      for (let j = 0; j < rows.length; j += 1) {
        const v = rows[j];
        for (let i = 0; i <= cols; i += 1) {
          const x = -SPAN + ((piece + i / cols) * SPAN * 2) / pieces;
          this.stoneAt(x, v, point, normal);
          position.set([point.x, point.y, point.z], o * 3);
          normals.set([normal.x, normal.y, normal.z], o * 3);
          const gi = clamp(Math.round((x + SPAN) / CELL), 0, GW - 1);
          const gj = clamp(Math.round(v / CELL), 0, GH - 1);
          const at = (gj * GW + gi) * 3;
          colour.set([this.tint[at], this.tint[at + 1], this.tint[at + 2]], o * 3);
          uv.set([x / 2.6, v / 2.6], o * 2);
          field.set([(x + SPAN) / (SPAN * 2), v / V_SPAN], o * 2);
          if (j < rows.length - 1 && i < cols) {
            const a = o;
            const b = o + 1;
            const c = o + cols + 1;
            const d = c + 1;
            index.push(a, b, d, a, d, c);
          }
          o += 1;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
      geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colour, 3));
      geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geometry.setAttribute('aField', new THREE.BufferAttribute(field, 2));
      geometry.setIndex(index);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}
