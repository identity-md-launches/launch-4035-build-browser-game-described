// Spores: how the moss gets over bare stone. Tending raises a clump of stalks,
// the stalks ripen, creeping over a ripe clump gathers what is in it, and a
// spore let go flies out and starts a new cushion where it lands.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { MossField } from './moss';
import { speckle } from './textures';
import { clamp, ease, lerp, makeRng, smooth } from './util';
import { farthest, REACH, type Place, type Wall } from './wall';
import type { Sparks } from './water';

export const POUCH = 6;
/** Spores in one ripe clump. */
const CLUMP = 2;
const STALKS = 16;
const RIPEN = 1.8;
const FLIGHTS = 5;
const SEEDS = 7;

interface Stalk extends Place { at: THREE.Vector3; turn: THREE.Quaternion; age: number; here: boolean; size: number; taken: boolean }
interface Flight extends Place { from: THREE.Vector3; to: THREE.Vector3; normal: THREE.Vector3; age: number; long: number; live: boolean }

/** Seven thin stalks in a loose clump, each with a capsule nodding at its tip. */
function clumpGeometry(): THREE.BufferGeometry {
  const rand = makeRng(818);
  const parts: THREE.BufferGeometry[] = [];
  const tint = (g: THREE.BufferGeometry, r: number, gr: number, b: number): THREE.BufferGeometry => {
    const c = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < c.length; i += 3) c.set([r, gr, b], i);
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g;
  };
  for (let i = 0; i < 7; i += 1) {
    const a = i * 2.4;
    const r = i === 0 ? 0 : 0.05 + rand() * 0.11;
    const long = 0.42 + rand() * 0.26;
    const foot = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
    const tip = new THREE.Vector3(Math.cos(a) * (r * 2.1 + 0.03), long, Math.sin(a) * (r * 2.1 + 0.03));
    const curve = new THREE.QuadraticBezierCurve3(foot, new THREE.Vector3(foot.x, long * 0.7, foot.z), tip);
    parts.push(tint(new THREE.TubeGeometry(curve, 6, 0.0085, 5), 0.62, 0.22, 0.1));
    const cap = new THREE.CapsuleGeometry(0.034, 0.06, 4, 9);
    cap.rotateZ(-Math.cos(a) * 0.7).rotateX(Math.sin(a) * 0.7);
    cap.translate(tip.x, tip.y + 0.03, tip.z);
    parts.push(tint(cap, 1, 0.72, 0.2));
  }
  return mergeGeometries(parts);
}

export class Spores {
  readonly group = new THREE.Group();
  /** Spores in hand, and the day's counts. */
  held = 0;
  raised = 0;
  gathered = 0;
  sown = 0;
  /** Where a spore let go now would land. */
  readonly aim: Place = { x: 0, v: 0 };
  /** True when there is bare stone there to land on. */
  aimBare = false;
  private readonly stalks: Stalk[] = [];
  private readonly flights: Flight[] = [];
  private readonly clumps: THREE.InstancedMesh;
  private readonly seeds: THREE.InstancedMesh;
  private readonly marker: THREE.Mesh;
  private readonly normal = new THREE.Vector3();
  private readonly spot = new THREE.Vector3();
  private readonly spin = new THREE.Quaternion();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private readonly out = new THREE.Vector3(0, 0, 1);
  private readonly size = new THREE.Vector3();
  private readonly m = new THREE.Matrix4();
  private readonly tint = new THREE.Color();
  private readonly green = new THREE.Color(0.42, 0.62, 0.3);
  private readonly gold = new THREE.Color(1.35, 1.1, 0.9);
  private clock = 0;
  private look = 0;
  private wild = 0;
  private shown = 0;

  constructor(kit: Kit, private readonly wall: Wall, private readonly field: MossField, private readonly sparks: Sparks) {
    const stalkMat = new THREE.MeshStandardMaterial({ map: speckle(kit, 111), vertexColors: true, roughness: 0.55, emissive: 0x3a1c06, emissiveIntensity: 0.5 });
    this.clumps = new THREE.InstancedMesh(clumpGeometry(), stalkMat, STALKS);
    this.clumps.castShadow = true;
    this.clumps.receiveShadow = true;
    const seedMat = new THREE.MeshStandardMaterial({ color: 0xffd98a, map: speckle(kit, 112), roughness: 0.6, emissive: 0xffb648, emissiveIntensity: 1.5 });
    this.seeds = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.038, 1), seedMat, FLIGHTS * SEEDS);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xffe3a0, map: speckle(kit, 113), roughness: 0.6, emissive: 0xffc65e, emissiveIntensity: 0.9, transparent: true, opacity: 0.85, depthWrite: false });
    this.marker = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.022, 8, 44), ringMat);
    this.marker.visible = false;
    for (const mesh of [this.clumps, this.seeds]) mesh.frustumCulled = false;
    for (let i = 0; i < STALKS; i += 1) this.stalks.push({ x: 0, v: 0, at: new THREE.Vector3(), turn: new THREE.Quaternion(), age: 0, here: false, size: 0, taken: false });
    for (let i = 0; i < FLIGHTS; i += 1) this.flights.push({ x: 0, v: 0, from: new THREE.Vector3(), to: new THREE.Vector3(), normal: new THREE.Vector3(), age: 0, long: 1, live: false });
    this.clumps.setColorAt(0, this.green);
    this.group.add(this.clumps, this.seeds, this.marker);
    this.draw();
  }

  clear(): void {
    for (const s of this.stalks) { s.here = false; s.size = 0; s.taken = false; }
    for (const f of this.flights) f.live = false;
    this.held = 0; this.raised = 0; this.gathered = 0; this.sown = 0; this.wild = 0; this.shown = 0;
    this.marker.visible = false;
    this.draw();
  }

  get standing(): number { let n = 0; for (const s of this.stalks) if (s.here) n += 1; return n; }

  /** Raise a clump on green near a place, at least `near` away from it. Returns where, or null if there is no room. */
  raise(x: number, v: number, near: number, far: number, lush = 0): Place | null {
    const free = this.stalks.find((s) => !s.here && s.size < 0.02);
    if (!free) return null;
    for (let tries = 0; tries < 26; tries += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = lerp(near, far, Math.random());
      const px = x + Math.cos(a) * r;
      const pv = v + Math.sin(a) * r;
      if (Math.abs(px) > REACH || pv < 0.7 || pv > farthest(px) - 0.35) continue;
      if (this.field.coverAt(px, pv) < 0.6 || this.field.lushAt(px, pv) < lush) continue;
      if (this.stalks.some((s) => s.here && Math.hypot(s.x - px, s.v - pv) < 0.6)) continue;
      free.x = px; free.v = pv; free.age = 0; free.here = true; free.taken = false; free.size = 0;
      this.wall.stoneAt(px, pv, free.at, this.normal);
      this.normal.y += 0.6;
      this.normal.normalize();
      free.turn.setFromUnitVectors(this.up, this.normal).multiply(this.spin.setFromAxisAngle(this.up, Math.random() * 6.28));
      return free;
    }
    return null;
  }

  /** Take the ripe clumps within reach. Returns where one was, or null. A full pouch leaves them standing. */
  gather(x: number, v: number, reach: number): THREE.Vector3 | null {
    if (this.held >= POUCH) return null;
    for (const s of this.stalks) {
      if (!s.here || s.age < RIPEN || Math.hypot(s.x - x, s.v - v) > reach) continue;
      s.here = false;
      s.taken = true;
      this.held = Math.min(POUCH, this.held + CLUMP);
      this.gathered += CLUMP;
      return this.spot.copy(s.at).addScaledVector(this.out, 0.25);
    }
    return null;
  }

  /** The nearest ripe clump, for a sign. */
  nearest(x: number, v: number): Stalk | null {
    let best: Stalk | null = null;
    let far = 8;
    for (const s of this.stalks) {
      const away = Math.hypot(s.x - x, s.v - v);
      if (s.here && s.age >= RIPEN && away < far) { far = away; best = s; }
    }
    return best;
  }

  /** Choose where a spore would land: bare stone a little way off, best the way the heart is heading, and best of all a hollow. view is how far to either side can be seen. */
  seek(x: number, v: number, headX: number, headV: number, wanted: Place[], view: number): void {
    let top = -9;
    let bare = false;
    for (let ring = 0; ring < 4; ring += 1) {
      const r = Math.min(2.9, 1.5 + view * 0.35) + ring * 0.85;
      for (let i = 0; i < 16; i += 1) {
        const a = (i / 16) * Math.PI * 2;
        const px = x + Math.cos(a) * r;
        const pv = v + Math.sin(a) * r;
        if (Math.abs(px) > REACH - 0.4 || pv < 0.8 || pv > farthest(px) - 0.7) continue;
        let green = 0;
        for (const [ox, ov] of [[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]]) green += this.field.coverAt(px + ox, pv + ov) / 5;
        const mark = (1 - green) * 2 + (Math.cos(a) * headX + Math.sin(a) * headV) * 0.9 - Math.abs(r - 4) * 0.12 - (Math.abs(px - x) > view ? 0.9 : 0) - (Math.hypot(px - this.aim.x, pv - this.aim.v) > 0.9 ? 0.18 : 0);
        if (mark > top) { top = mark; this.spot.set(px, pv, 0); bare = green < 0.4; }
      }
    }
    for (const w of wanted) {
      const away = Math.hypot(w.x - x, w.v - v);
      if (away > 1.4 && away < 6 && (w.x - x) * headX + (w.v - v) * headV > -0.4 * away) { this.spot.set(w.x, w.v, 0); bare = true; break; }
    }
    this.aim.x = this.spot.x;
    this.aim.v = this.spot.y;
    this.aimBare = bare;
  }

  /** Let one spore go from the heart. */
  release(from: THREE.Vector3): void {
    const f = this.flights.find((one) => !one.live) ?? this.flights[0];
    this.held -= 1;
    this.sown += 1;
    this.send(f, from, this.aim);
  }

  private send(f: Flight, from: THREE.Vector3, to: Place): void {
    f.x = to.x; f.v = to.v; f.age = 0; f.live = true;
    f.from.copy(from);
    this.wall.stoneAt(to.x, to.v, f.to, f.normal);
    f.long = 0.8 + f.from.distanceTo(f.to) * 0.14;
  }

  /** dry: clumps also ripen by themselves on the lushest moss. land is called where each spore comes down. */
  update(dt: number, x: number, v: number, dry: boolean, calm: boolean, land: (x: number, v: number, at: THREE.Vector3, normal: THREE.Vector3) => void): void {
    this.clock += dt;
    this.wild += dt;
    if (this.wild > 11) { this.wild = 0; if (dry && this.standing < 5) this.raise(x, v, 1.6, 5.5, 0.72); }
    for (const s of this.stalks) {
      if (s.here) {
        const was = s.age;
        s.age += dt;
        if (was < RIPEN && s.age >= RIPEN) this.sparks.burst(this.spot.copy(s.at).addScaledVector(this.out, 0.3), this.out, 5, 0.5, 0.05, 0.1, this.tint.setRGB(0.8, 0.55, 0.2));
      }
      s.size = lerp(s.size, s.here ? 1 : 0, ease(s.here ? 3.2 : 11, dt));
    }
    for (const f of this.flights) {
      if (!f.live) continue;
      f.age += dt / f.long;
      this.arc(f, Math.min(1, f.age), this.spot);
      if (Math.random() < dt * 40) this.sparks.add(this.spot.x, this.spot.y, this.spot.z, (Math.random() - 0.5) * 0.3, 0.1, (Math.random() - 0.5) * 0.3, 0.7, 0.05, 0.25, 0.7, 0.5, 0.2);
      if (f.age >= 1) { f.live = false; land(f.x, f.v, f.to, f.normal); }
    }
    // The ring on the stone that shows where the next one goes.
    this.shown = lerp(this.shown, this.held > 0 && this.aimBare ? 1 : 0, ease(6, dt));
    this.marker.visible = this.shown > 0.03;
    if (this.marker.visible) {
      this.wall.restAt(this.aim.x, this.aim.v, this.spot, this.normal);
      this.spot.addScaledVector(this.normal, 0.26);
      if (this.marker.position.distanceTo(this.spot) > 6) this.marker.position.copy(this.spot);
      this.marker.position.lerp(this.spot, ease(9, dt));
      this.marker.quaternion.slerp(this.spin.setFromUnitVectors(this.out, this.normal), ease(9, dt));
      this.marker.scale.setScalar(this.shown * (1 + (calm ? 0 : Math.sin(this.clock * 3) * 0.06)));
    }
    this.draw();
  }

  private arc(f: Flight, k: number, out: THREE.Vector3): THREE.Vector3 {
    const lift = Math.sin(Math.PI * k);
    out.lerpVectors(f.from, f.to, k * k * (3 - 2 * k));
    out.y += lift * 0.75;
    out.z += lift * 1.25;
    return out;
  }

  private draw(): void {
    this.stalks.forEach((s, i) => {
      const k = Math.max(0.0001, s.size * (s.here ? 0.72 + 0.28 * smooth(0, RIPEN, s.age) : 1));
      this.m.compose(s.at, s.turn, this.size.set(k, k * (s.here ? smooth(-0.3, 1.1, s.age) : 0.4), k));
      this.clumps.setMatrixAt(i, this.m);
      this.clumps.setColorAt(i, this.tint.copy(this.green).lerp(this.gold, smooth(0.5, RIPEN, s.age)));
    });
    this.clumps.instanceMatrix.needsUpdate = true;
    if (this.clumps.instanceColor) this.clumps.instanceColor.needsUpdate = true;
    this.spin.identity();
    this.flights.forEach((f, i) => {
      for (let s = 0; s < SEEDS; s += 1) {
        const k = clamp(f.age * 1.22 - s * 0.035, 0, 1);
        const live = f.live && k > 0;
        if (live) {
          this.arc(f, k, this.spot);
          this.spot.x += Math.sin(this.clock * 7 + s * 1.9) * 0.09 * Math.sin(Math.PI * k);
          this.spot.y += Math.cos(this.clock * 6 + s * 2.7) * 0.08 * Math.sin(Math.PI * k);
        }
        this.seeds.setMatrixAt(i * SEEDS + s, this.m.compose(this.spot, this.spin, this.size.setScalar(live ? 1.25 - s * 0.1 : 0.0001)));
      }
    });
    this.seeds.instanceMatrix.needsUpdate = true;
  }
}
