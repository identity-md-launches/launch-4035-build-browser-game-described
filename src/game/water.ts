// Everything wet: the seven drips, the beads of dew, the rain, and the small
// sparks of water and spore that fly up when something happens.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { barkSurface, glow, stoneSurface, waterBead } from './textures';
import { ease, lerp, makeRng } from './util';
import { farthest, heightAt, REACH, topness, type Place, type Wall } from './wall';

export const DRIPS: Place[] = [
  { x: -14.4, v: 2.7 }, { x: -8.4, v: 4.9 }, { x: -1.8, v: 1.7 }, { x: 2.7, v: 4.7 },
  { x: 9.3, v: 2.1 }, { x: 13.6, v: 1.6 }, { x: 19.6, v: 4.6 },
];
const FALL = 1.15;

/** Sparks: a pool of small glowing points. */
export class Sparks {
  readonly points: THREE.Points;
  private readonly pos: THREE.BufferAttribute;
  private readonly col: THREE.BufferAttribute;
  private readonly size: THREE.BufferAttribute;
  private readonly vel: Float32Array;
  private readonly life: Float32Array;
  private readonly span: Float32Array;
  private readonly fall: Float32Array;
  private readonly big: Float32Array;
  private next = 0;

  constructor(kit: Kit, private readonly most: number) {
    const g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(most * 3), 3);
    this.col = new THREE.BufferAttribute(new Float32Array(most * 3), 3);
    this.size = new THREE.BufferAttribute(new Float32Array(most), 1);
    this.vel = new Float32Array(most * 3);
    this.life = new Float32Array(most);
    this.span = new Float32Array(most).fill(1);
    this.fall = new Float32Array(most);
    this.big = new Float32Array(most);
    g.setAttribute('position', this.pos);
    g.setAttribute('color', this.col);
    g.setAttribute('aSize', this.size);
    const m = new THREE.PointsMaterial({ map: glow(kit), vertexColors: true, transparent: true, depthWrite: false, size: 1, sizeAttenuation: true, blending: THREE.AdditiveBlending });
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = `attribute float aSize;\n${shader.vertexShader}`.replace('gl_PointSize = size;', 'gl_PointSize = size * aSize;');
    };
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
  }

  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, fall: number, r: number, g: number, b: number): void {
    const i = this.next;
    this.next = (this.next + 1) % this.most;
    this.pos.setXYZ(i, x, y, z);
    this.col.setXYZ(i, r, g, b);
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = life; this.span[i] = life; this.fall[i] = fall; this.big[i] = size;
  }

  burst(at: THREE.Vector3, normal: THREE.Vector3, count: number, speed: number, size: number, fall: number, colour: THREE.Color): void {
    for (let i = 0; i < count; i += 1) {
      const k = speed * (0.4 + Math.random() * 0.8);
      this.add(
        at.x + (Math.random() - 0.5) * 0.25, at.y + (Math.random() - 0.5) * 0.25, at.z + (Math.random() - 0.5) * 0.25,
        (normal.x + (Math.random() - 0.5) * 1.8) * k, (normal.y + (Math.random() - 0.3) * 1.6) * k, (normal.z + (Math.random() - 0.5) * 1.8) * k,
        0.5 + Math.random() * 0.7, size * (0.6 + Math.random() * 0.8), fall, colour.r, colour.g, colour.b,
      );
    }
  }

  update(dt: number): void {
    for (let i = 0; i < this.most; i += 1) {
      if (this.life[i] <= 0) { if (this.size.getX(i) !== 0) this.size.setX(i, 0); continue; }
      this.life[i] -= dt;
      const o = i * 3;
      this.vel[o + 1] -= this.fall[i] * dt;
      this.pos.setXYZ(i, this.pos.getX(i) + this.vel[o] * dt, this.pos.getY(i) + this.vel[o + 1] * dt, this.pos.getZ(i) + this.vel[o + 2] * dt);
      const k = Math.max(0, this.life[i] / this.span[i]);
      this.size.setX(i, this.big[i] * Math.sin(Math.PI * Math.min(1, k * 1.15 + 0.02)));
    }
    this.pos.needsUpdate = true;
    this.col.needsUpdate = true;
    this.size.needsUpdate = true;
  }
}

const WATER = new THREE.Color(0.55, 0.7, 0.85);

interface Drip { place: Place; at: THREE.Vector3; normal: THREE.Vector3; from: THREE.Vector3; drop: THREE.Mesh; pool: THREE.Group; phase: number; pace: number; reached: boolean; grown: number }

export class Drips {
  readonly group = new THREE.Group();
  readonly list: Drip[] = [];
  reached = 0;

  constructor(kit: Kit, wall: Wall, private readonly sparks: Sparks) {
    const stone = stoneSurface(kit, 71);
    const bark = barkSurface(kit, 72);
    const lipMat = new THREE.MeshStandardMaterial({ color: 0x8d8a7e, map: stone.map, normalMap: stone.normal, roughness: 0.55 });
    const rootMat = new THREE.MeshStandardMaterial({ color: 0xb99a78, map: bark.map, normalMap: bark.normal, roughness: 0.7 });
    const clear = waterBead(kit, 73);
    const bead = new THREE.SphereGeometry(1, 16, 10);
    const n = new THREE.Vector3();
    DRIPS.forEach((place, i) => {
      const at = new THREE.Vector3();
      const normal = new THREE.Vector3();
      const from = new THREE.Vector3();
      wall.stoneAt(place.x, place.v, at, normal);
      wall.restAt(place.x, place.v + FALL, from, n);
      from.addScaledVector(n, 0.22);
      from.x = at.x;
      from.z = Math.max(from.z, at.z + 0.1);
      // Water comes off a jutting stone, or down the end of a root.
      if (i % 3 === 1) {
        // Ivy roots: out of the soil on top of the wall, over its shoulder and down the stones, holding close.
        const hair = makeRng(300 + i);
        for (let k = 0; k < 7; k += 1) {
          const s = k - 3;
          const brow = heightAt(at.x + s * 0.3) + 0.55;
          const end = k === 3 ? place.v + FALL + 0.1 : place.v + FALL - 0.5 + hair() * 1.5;
          const steps = 9;
          const line: THREE.Vector3[] = [];
          for (let step = 0; step <= steps; step += 1) {
            const down = step / steps;
            const spread = s * lerp(0.34, k === 3 ? 0 : 0.13, down) + Math.sin(down * 7 + k * 1.9) * 0.09;
            const spot = new THREE.Vector3();
            wall.restAt(at.x + spread, lerp(brow, end, down), spot, n);
            line.push(spot.addScaledVector(n, step === 0 ? -0.05 : 0.035));
          }
          if (k === 3) line.push(from.clone().setY(from.y + 0.03));
          const long = 40;
          const thick = k === 3 ? 0.05 : 0.018 + hair() * 0.02;
          const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), long, 1, 6);
          const curve = new THREE.CatmullRomCurve3(line);
          const tp = tube.attributes.position;
          const mid = new THREE.Vector3();
          for (let ring = 0; ring <= long; ring += 1) {
            curve.getPointAt(ring / long, mid);
            const r = thick * lerp(1.15, 0.3, ring / long) * (1 + 0.16 * Math.sin(ring * 1.7 + k));
            for (let c = 0; c <= 6; c += 1) {
              const o = ring * 7 + c;
              tp.setXYZ(o, mid.x + (tp.getX(o) - mid.x) * r, mid.y + (tp.getY(o) - mid.y) * r, mid.z + (tp.getZ(o) - mid.z) * r);
            }
          }
          const root = new THREE.Mesh(tube, rootMat);
          root.castShadow = true;
          root.receiveShadow = true;
          this.group.add(root);
        }
      } else {
        const g = new THREE.DodecahedronGeometry(0.42, 2);
        const p = g.attributes.position;
        for (let k = 0; k < p.count; k += 1) p.setXYZ(k, p.getX(k) * 0.95, p.getY(k) * 0.5 + Math.sin(p.getX(k) * 7 + i) * 0.03, p.getZ(k) * 1.15);
        g.computeVertexNormals();
        const lip = new THREE.Mesh(g, lipMat);
        lip.position.set(from.x + 0.04, from.y + 0.17, from.z - 0.38);
        lip.rotation.set(0.24, i, 0.05 * (i % 2 ? 1 : -1));
        lip.castShadow = true;
        lip.receiveShadow = true;
        this.group.add(lip);
      }
      const drop = new THREE.Mesh(bead, clear);
      this.group.add(drop);
      const pool = new THREE.Group();
      const rand = makeRng(90 + i);
      for (let k = 0; k < 9; k += 1) {
        const b = new THREE.Mesh(bead, clear);
        const r = k === 0 ? 0 : 0.16 + rand() * 0.3;
        const a = rand() * 6.28;
        wall.stoneAt(place.x + Math.cos(a) * r, place.v + Math.sin(a) * r - 0.05, b.position, n);
        const s = k === 0 ? 0.13 : 0.035 + rand() * 0.05;
        b.scale.set(s, s, s * 0.62);
        pool.add(b);
      }
      this.group.add(pool);
      this.list.push({ place, at, normal, from, drop, pool, phase: rand(), pace: 0.42 + rand() * 0.22, reached: false, grown: 0 });
    });
  }

  reset(): void {
    this.reached = 0;
    for (const d of this.list) { d.reached = false; d.grown = 0; }
  }

  /** Calls `splash` with the index of each drip that lands in this step. */
  update(dt: number, rain: number, splash: (index: number) => void): void {
    this.list.forEach((d, i) => {
      d.phase += dt * d.pace * (1 + rain * 1.4 + (d.reached ? 0.5 : 0));
      const fallFor = 0.24;
      if (d.phase >= 1) {
        d.phase -= 1;
        this.sparks.burst(d.at, d.normal, 7, 0.9, 0.05, 5, WATER);
        splash(i);
      }
      const hang = 1 - fallFor;
      if (d.phase < hang) {
        const k = d.phase / hang;
        const s = 0.012 + k * 0.045;
        d.drop.position.copy(d.from);
        d.drop.position.y -= s * 1.1;
        d.drop.scale.set(s, s * (1 + k * 0.5), s);
      } else {
        const k = (d.phase - hang) / fallFor;
        d.drop.position.lerpVectors(d.from, d.at, k * k);
        d.drop.scale.set(0.045, 0.085, 0.045);
      }
      d.grown = lerp(d.grown, d.reached ? 1 : 0, ease(1.4, dt));
      d.pool.visible = true;
      const s = 0.6 + d.grown * 0.55;
      d.pool.children.forEach((b, k) => { if (k === 0) b.scale.set(0.13 * s, 0.13 * s, 0.08 * s); });
    });
  }
}

const DEWS = 46;

export class Dew {
  readonly mesh: THREE.InstancedMesh;
  private readonly spots: Array<{ at: THREE.Vector3; x: number; v: number; size: number; here: boolean; taken: boolean }> = [];
  private readonly m = new THREE.Matrix4();
  private readonly s = new THREE.Vector3();
  private readonly q = new THREE.Quaternion();

  constructor(kit: Kit) {
    const clear = waterBead(kit, 81);
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.105, 16, 12), clear, DEWS);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < DEWS; i += 1) this.spots.push({ at: new THREE.Vector3(), x: 0, v: 0, size: 0, here: false, taken: true });
    this.draw();
  }

  /** Lay a fresh fall of dew. */
  settle(wall: Wall, rand: () => number): void {
    const n = new THREE.Vector3();
    this.spots.forEach((spot, i) => {
      if (spot.here && !spot.taken) return;
      // Spread along the whole wall, in loose threes.
      const lane = Math.floor(i / 3) * 3;
      spot.x = Math.max(-REACH, Math.min(REACH, -REACH + ((lane + 1.5) / DEWS) * REACH * 2 + (rand() - 0.5) * 2.6));
      spot.v = 0.8 + rand() * (farthest(spot.x) - 1.3);
      wall.stoneAt(spot.x, spot.v, spot.at, n);
      spot.at.addScaledVector(n, 0.06);
      spot.here = true;
      spot.taken = false;
    });
  }

  /** The sun takes what is left. */
  dry(): void { for (const spot of this.spots) spot.here = false; }
  clear(): void { for (const spot of this.spots) { spot.here = false; spot.taken = true; spot.size = 0; } this.draw(); }

  /** Take the first bead within reach, if there is one. */
  take(x: number, v: number, reach: number): THREE.Vector3 | null {
    for (const spot of this.spots) {
      if (spot.here && !spot.taken && Math.hypot(spot.x - x, spot.v - v) < reach) { spot.taken = true; return spot.at; }
    }
    return null;
  }

  update(dt: number): void {
    for (const spot of this.spots) spot.size = lerp(spot.size, spot.here && !spot.taken ? 1 : 0, ease(spot.taken ? 14 : 1.2, dt));
    this.draw();
  }

  private draw(): void {
    this.spots.forEach((spot, i) => {
      const k = Math.max(0.0001, spot.size * (0.7 + ((i * 7) % 5) * 0.12));
      this.mesh.setMatrixAt(i, this.m.compose(spot.at, this.q, this.s.set(k, k * 0.92, k * 0.8)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Rain: streaks in a box that goes where the camera goes. */
export class Rain {
  readonly lines: THREE.LineSegments;
  private readonly u = { uTime: { value: 0 }, uFade: { value: 0 }, uAt: { value: new THREE.Vector3() }, uLight: { value: new THREE.Color(0.6, 0.7, 0.8) } };
  private splashIn = 0;
  private readonly p = new THREE.Vector3();
  private readonly n = new THREE.Vector3();

  constructor(kit: Kit) {
    const count = kit.quality === 'low' ? 420 : kit.quality === 'medium' ? 900 : 1500;
    const seed = new Float32Array(count * 6);
    const end = new Float32Array(count * 2);
    const rand = makeRng(12);
    for (let i = 0; i < count; i += 1) {
      const a = rand(); const b = rand(); const c = rand();
      seed.set([a, b, c, a, b, c], i * 6);
      end[i * 2 + 1] = 1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(seed, 3));
    g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false,
      vertexShader: `attribute float aEnd; uniform float uTime; uniform vec3 uAt; varying float vA;
        void main() {
          vec3 box = vec3( 22.0, 14.0, 18.0 );
          vec3 p = position;
          p.y = fract( p.y - uTime * ( 0.85 + position.x * 0.3 ) );
          p.x = fract( p.x - uAt.x / box.x ); p.z = fract( p.z - uAt.z / box.z );
          vec3 w = uAt + ( p - 0.5 ) * box;
          w.y += aEnd * 0.42; w.x += aEnd * 0.05;
          vA = 1.0 - aEnd * 0.85;
          gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
        }`,
      fragmentShader: 'uniform float uFade; uniform vec3 uLight; varying float vA; void main() { gl_FragColor = vec4( uLight, uFade * 0.36 * vA ); }',
    });
    this.lines = new THREE.LineSegments(g, m);
    this.lines.frustumCulled = false;
  }

  update(dt: number, rain: number, eye: THREE.Vector3, light: number, wall: Wall, x: number, v: number, sparks: Sparks): void {
    this.u.uTime.value += dt;
    this.u.uFade.value = rain;
    this.u.uAt.value.copy(eye);
    this.u.uLight.value.setRGB(0.55 + light * 0.3, 0.62 + light * 0.3, 0.7 + light * 0.3);
    this.lines.visible = rain > 0.01;
    if (rain < 0.15) return;
    this.splashIn -= dt * rain;
    while (this.splashIn < 0) {
      this.splashIn += 0.02;
      const sx = x + (Math.random() - 0.5) * 11;
      const sv = v + (Math.random() - 0.35) * 7;
      if (sv < 0.2 || sv > farthest(sx) || (topness(sx, sv) < 0.3 && Math.random() < 0.55)) continue;
      wall.stoneAt(sx, sv, this.p, this.n);
      for (let i = 0; i < 2; i += 1) sparks.add(this.p.x, this.p.y, this.p.z, this.n.x + (Math.random() - 0.5) * 1.4, 0.8 + Math.random() * 0.8, this.n.z * 0.9 + (Math.random() - 0.5), 0.22, 0.045, 7, 0.4, 0.47, 0.55);
    }
  }
}
