// The three guests: a bumblebee, a wren and a toad. Each comes to live in one of
// the hollows once the moss has lined it, and each then does something for the
// moss: the bee opens buds in the dry, the wren carries spores, the toad keeps a
// pool to drink from.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { Flowers } from './flowers';
import type { MossField } from './moss';
import { speckle, waterBead } from './textures';
import { clamp, ease, lerp, makeRng, smooth } from './util';
import { farthest, REACH, type Place, type Wall } from './wall';

export interface GuestWorld {
  /** Seconds, and 0 to 1 through the day. */
  clock: number;
  t: number;
  rain: number;
  calm: boolean;
  /** Where the heart is. */
  x: number;
  v: number;
}

type Tint = (x: number, y: number, z: number) => [number, number, number];

/** A shape with its colours painted on its points, ready to be merged with others. */
function part(g: THREE.BufferGeometry, tint: Tint): THREE.BufferGeometry {
  const flat = g.index ? g.toNonIndexed() : g;
  const p = flat.attributes.position;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) c.set(tint(p.getX(i), p.getY(i), p.getZ(i)), i * 3);
  flat.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return flat;
}

/** Short hairs standing off a rounded shape, each the colour of the coat under it. back lays them toward -z, as feathers lie. */
function coat(count: number, long: number, wide: number, back: number, tint: Tint, x: number, y: number, z: number, sx: number, sy: number, sz: number): THREE.BufferGeometry {
  const rand = makeRng(count + Math.floor(sz * 1000));
  const position: number[] = [];
  const normal: number[] = [];
  const uv: number[] = [];
  const colour: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const h = 1 - ((i + 0.5) / count) * 2;
    const a = i * 2.39996;
    const r = Math.sqrt(1 - h * h);
    const n = [(Math.cos(a) * r) / sx, h / sy, (Math.sin(a) * r) / sz];
    const len = Math.hypot(n[0], n[1], n[2]);
    const [nx, ny, nz] = [n[0] / len, n[1] / len, n[2] / len];
    const px = x + Math.cos(a) * r * sx; const py = y + h * sy; const pz = z + Math.sin(a) * r * sz;
    const l = long * (0.6 + rand() * 0.8);
    // Across the hair: any way that is square to it.
    const c = Math.cos(a * 3) * wide; const s = Math.sin(a * 3) * wide;
    const shade = 0.72 + rand() * 0.6;
    const t = tint(px, py, pz);
    position.push(px + ny * c + nz * s, py - nx * c, pz - nx * s, px - ny * c - nz * s, py + nx * c, pz + nx * s);
    position.push(px + nx * l + (rand() - 0.5) * l * 0.35, py + ny * l + (rand() - 0.5) * l * 0.35, pz + (nz - back) * l);
    for (let k = 0; k < 3; k += 1) {
      normal.push(nx, ny, nz);
      uv.push(k * 0.4, k === 2 ? 1 : 0);
      const lit = shade * (k === 2 ? 1.25 : 0.7);
      colour.push(t[0] * lit, t[1] * lit, t[2] * lit);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
  return g;
}

const ball = (x: number, y: number, z: number, sx: number, sy: number, sz: number): THREE.BufferGeometry => new THREE.SphereGeometry(1, 20, 14).scale(sx, sy, sz).translate(x, y, z);

function skin(kit: Kit, seed: number, roughness: number, relief: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map: speckle(kit, seed), bumpMap: speckle(kit, seed + 1), bumpScale: relief, vertexColors: true, roughness, side: THREE.DoubleSide });
}

function solid(parts: THREE.BufferGeometry[], material: THREE.Material): THREE.Mesh {
  const mesh = new THREE.Mesh(mergeGeometries(parts), material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

const BLACK: Tint = () => [0.035, 0.03, 0.028];

export class Bee {
  readonly group = new THREE.Group();
  here = false;
  private readonly wings: THREE.Mesh[] = [];
  private readonly goal = new THREE.Vector3();
  private readonly spot: Place = { x: 0, v: 0 };
  private wait = 0;
  private errand: 'home' | 'bud' | 'flower' = 'home';
  private shown = 0;

  constructor(kit: Kit, private readonly home: Place, private readonly seat: THREE.Vector3, private readonly flowers: Flowers) {
    const rear: Tint = (x, y, z) => { const at = z + Math.sin(x * 70 + y * 50) * 0.007; return at > -0.1 && at < -0.035 ? [0.72, 0.36, 0.04] : at < -0.17 ? [0.8, 0.76, 0.66] : [0.05, 0.04, 0.035]; };
    const front: Tint = (x, y, z) => (z + Math.sin(x * 80) * 0.007 > 0.06 ? [0.72, 0.36, 0.04] : [0.05, 0.04, 0.035]);
    const body = solid([
      part(ball(0, 0, -0.07, 0.115, 0.11, 0.155), rear),
      part(ball(0, 0.015, 0.09, 0.095, 0.095, 0.085), front),
      coat(1300, 0.017, 0.0042, 0.7, rear, 0, 0, -0.07, 0.115, 0.11, 0.155),
      coat(900, 0.017, 0.0042, 0.4, front, 0, 0.015, 0.09, 0.095, 0.095, 0.085),
      part(ball(0, 0, 0.185, 0.055, 0.055, 0.05), BLACK),
      ...[-1, 1].map((s) => part(new THREE.CylinderGeometry(0.004, 0.006, 0.1, 5).translate(0, 0.05, 0).rotateX(0.9).rotateZ(-s * 0.5).translate(s * 0.02, 0.03, 0.21), BLACK)),
      ...[-1, 1].flatMap((s) => [-0.02, 0.04, 0.1].map((z) => part(new THREE.CylinderGeometry(0.007, 0.004, 0.11, 5).translate(0, -0.055, 0).rotateZ(s * 0.5).translate(s * 0.05, -0.06, z), BLACK))),
    ], skin(kit, 121, 0.95, 2.4));
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xe6eef2, map: speckle(kit, 123), transparent: true, opacity: 0.5, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false });
    for (const s of [-1, 1]) {
      for (const [long, wide, z] of [[0.2, 0.075, 0.06], [0.14, 0.055, -0.01]]) {
        const wing = new THREE.Mesh(new THREE.CircleGeometry(1, 14).scale(long / 2, wide, 1).translate((s * long) / 2, 0, 0).rotateX(-Math.PI / 2).rotateY(s * 0.35), wingMat);
        wing.position.set(s * 0.03, 0.09, z);
        this.wings.push(wing);
        this.group.add(wing);
      }
    }
    this.group.add(body);
    this.reset();
  }

  reset(): void { this.here = false; this.shown = 0; this.group.visible = false; this.errand = 'home'; this.wait = 0; }

  arrive(): void {
    this.here = true;
    this.group.position.copy(this.seat).add(new THREE.Vector3(6, 3, 5));
    this.goal.copy(this.seat);
    this.errand = 'home';
    this.wait = 1.2;
  }

  /** Put it straight on its rounds, for the view behind the title. */
  settle(): void { this.here = true; this.shown = 1; this.group.position.copy(this.seat); this.wait = 0.3; }

  get hum(): number { return this.here && !this.resting ? 1 : 0; }
  private get resting(): boolean { return this.group.position.distanceTo(this.goal) < 0.06; }

  /** visit is called when it lands on a flower; what it does there is the day's business. */
  update(dt: number, w: GuestWorld, visit: (x: number, v: number, at: THREE.Vector3, bud: boolean) => void): void {
    this.shown = lerp(this.shown, this.here ? 1 : 0, ease(3, dt));
    this.group.visible = this.shown > 0.02;
    if (!this.group.visible) return;
    this.group.scale.setScalar(this.shown * 1.65);
    const p = this.group.position;
    const indoors = w.rain > 0.25 || w.t > 0.93;
    if (this.resting) {
      this.wait -= dt;
      if (this.wait <= 0 && !(indoors && this.errand === 'home')) {
        if (this.errand !== 'home') visit(this.spot.x, this.spot.v, p, this.errand === 'bud');
        const near = this.flowers.pick(false, w.x, w.v, 6) ?? this.flowers.pick(false, this.home.x, this.home.v, 8);
        const open = near ? null : this.flowers.pick(true, Math.random() < 0.6 ? w.x : this.home.x, Math.random() < 0.6 ? w.v : this.home.v, 7);
        const next = indoors ? null : near ?? open;
        this.errand = next ? (near ? 'bud' : 'flower') : 'home';
        if (next) { this.goal.copy(next.at); this.goal.y += 0.12; this.goal.z += 0.06; this.spot.x = next.x; this.spot.v = next.v; } else this.goal.copy(this.seat);
        this.wait = next ? 0.9 : 3;
      }
    }
    const away = p.distanceTo(this.goal);
    if (away > 0.05) {
      const speed = Math.min(2.6, away * 2.2 + 0.25);
      const k = Math.min(1, (speed * dt) / away);
      const dx = this.goal.x - p.x;
      const dz = this.goal.z - p.z;
      const flit = Math.min(1, away) * (w.calm ? 0.25 : 0.8);
      p.x += dx * k + Math.sin(w.clock * 4.3) * flit * dt;
      p.y += (this.goal.y - p.y) * k + Math.sin(w.clock * 6.1) * flit * dt;
      p.z += dz * k + smooth(0.4, 2, away) * dt * 0.9;
      if (away > 0.25) this.group.rotation.y = lerpAngle(this.group.rotation.y, Math.atan2(dx, dz + 0.001), ease(6, dt));
    }
    const still = this.resting && this.errand !== 'bud';
    this.wings.forEach((wing, i) => { const s = i < 2 ? -1 : 1; wing.rotation.z = s * (still ? -0.15 : 0.3 + Math.sin(w.clock * (w.calm ? 24 : 58) + i) * 0.6); });
  }
}

function lerpAngle(from: number, to: number, k: number): number {
  let bend = to - from;
  while (bend > Math.PI) bend -= Math.PI * 2;
  while (bend < -Math.PI) bend += Math.PI * 2;
  return from + bend * k;
}

export class Wren {
  readonly group = new THREE.Group();
  here = false;
  private readonly body: THREE.Mesh;
  private readonly head: THREE.Mesh;
  private readonly wings: THREE.Mesh[] = [];
  private readonly from = new THREE.Vector3();
  private readonly to = new THREE.Vector3();
  private readonly normal = new THREE.Vector3();
  private readonly spot: Place = { x: 0, v: 0 };
  private state: 'home' | 'out' | 'peck' | 'back' = 'home';
  private age = 0;
  private long = 1;
  private songIn = 3;
  private singing = 0;
  private shown = 0;

  constructor(kit: Kit, private readonly home: Place, private readonly perch: THREE.Vector3, private readonly wall: Wall, private readonly field: MossField) {
    const mat = skin(kit, 131, 0.85, 1.6);
    const back: Tint = (x, y, z) => { const bar = Math.sin(z * 70) * 0.06; return y > 0.02 ? [0.2 + bar, 0.088 + bar * 0.5, 0.034 + bar * 0.2] : [0.52, 0.36, 0.21]; };
    this.body = solid([
      part(ball(0, 0, 0, 0.17, 0.16, 0.2).rotateX(-0.35), back),
      coat(720, 0.03, 0.012, 1.7, back, 0, 0, 0, 0.168, 0.158, 0.198).rotateX(-0.35),
      part(new THREE.BoxGeometry(0.085, 0.24, 0.02, 1, 6, 1).translate(0, 0.14, 0).rotateX(-0.45).translate(0, 0.07, -0.17), (x, y) => { const bar = Math.sin(y * 90) * 0.08; return [0.19 + bar, 0.085 + bar * 0.5, 0.032 + bar * 0.2]; }),
      ...[-1, 1].map((s) => part(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 5).translate(s * 0.05, -0.2, 0.02), () => [0.4, 0.2, 0.1])),
    ], mat);
    const crown: Tint = (x, y, z) => (Math.abs(y - 0.04) < 0.018 && z > -0.02 ? [0.8, 0.66, 0.44] : y > 0 ? [0.19, 0.085, 0.032] : [0.56, 0.4, 0.25]);
    this.head = solid([
      part(ball(0, 0, 0, 0.115, 0.11, 0.12), crown),
      coat(460, 0.017, 0.007, 1.5, crown, 0, 0, -0.008, 0.113, 0.108, 0.114),
      part(new THREE.ConeGeometry(0.02, 0.12, 6).rotateX(Math.PI / 2 - 0.1).translate(0, 0, 0.16), () => [0.07, 0.05, 0.03]),
      ...[-1, 1].map((s) => part(ball(s * 0.092, 0.015, 0.055, 0.019, 0.019, 0.019), BLACK)),
    ], mat);
    for (const s of [-1, 1]) {
      const wing = solid([part(ball(s * 0.02, -0.02, -0.07, 0.026, 0.085, 0.16), back)], mat);
      wing.position.set(s * 0.155, 0.04, 0.03);
      this.wings.push(wing);
      this.body.add(wing);
    }
    this.group.add(this.body, this.head);
    this.reset();
  }

  reset(): void { this.here = false; this.shown = 0; this.group.visible = false; this.state = 'home'; this.age = 0; }

  arrive(): void {
    this.here = true;
    this.state = 'back';
    this.from.copy(this.perch).add(new THREE.Vector3(7, 4, 7));
    this.to.copy(this.perch);
    this.age = 0;
    this.long = 2.2;
    this.group.position.copy(this.from);
  }

  /** sow is called where it leaves a spore, sing when it sings. */
  update(dt: number, w: GuestWorld, sow: (x: number, v: number, at: THREE.Vector3, normal: THREE.Vector3) => void, sing: () => void): void {
    this.shown = lerp(this.shown, this.here ? 1 : 0, ease(4, dt));
    this.group.visible = this.shown > 0.02;
    if (!this.group.visible) return;
    this.group.scale.setScalar(this.shown * 1.5);
    this.age += dt;
    const flying = this.state === 'out' || this.state === 'back';
    if (flying) {
      const k = clamp(this.age / this.long, 0, 1);
      const s = k * k * (3 - 2 * k);
      this.group.position.lerpVectors(this.from, this.to, s);
      const lift = Math.sin(Math.PI * k);
      this.group.position.y += lift * 0.7;
      this.group.position.z += lift * 1.5;
      const dx = this.to.x - this.from.x;
      this.group.rotation.y = lerpAngle(this.group.rotation.y, k > 0.85 ? Math.sign(dx) * 0.5 : Math.atan2(dx, this.to.z - this.from.z + 0.4), ease(8, dt));
      if (k >= 1) { this.age = 0; this.state = this.state === 'out' ? 'peck' : 'home'; }
    } else if (this.state === 'peck') {
      if (this.age > 1.1) {
        sow(this.spot.x, this.spot.v, this.group.position, this.normal);
        this.fly('back', this.perch);
      }
    } else {
      this.group.position.copy(this.perch);
      const busy = w.rain < 0.3 && w.t < 0.9;
      if (busy && this.age > 9) this.leave(w);
      this.songIn -= dt;
      if (this.songIn < 0 && w.rain < 0.3) { this.songIn = 7 + Math.random() * 6; this.singing = 1.4; sing(); }
    }
    this.singing = Math.max(0, this.singing - dt);
    const hop = flying ? 0 : this.state === 'peck' ? Math.max(0, Math.sin(this.age * 11)) * 0.06 : Math.abs(Math.sin(w.clock * 2.2)) * 0.012;
    this.body.position.y = 0.24 + hop;
    const nod = this.state === 'peck' ? Math.max(0, Math.sin(this.age * 11)) * 0.9 : this.singing > 0 ? -0.55 + Math.sin(this.singing * 40) * 0.05 : Math.sin(w.clock * 0.7) * 0.12;
    this.head.position.set(0, 0.42 + hop - Math.max(0, nod) * 0.08, 0.13 + Math.max(0, nod) * 0.05);
    this.head.rotation.set(nod, flying ? 0 : Math.sin(Math.floor(w.clock * 1.3) * 2.4) * 0.55, 0);
    this.wings.forEach((wing, i) => { const s = i === 0 ? -1 : 1; wing.rotation.z = flying ? s * (0.9 + Math.sin(w.clock * (w.calm ? 18 : 42)) * 0.9) : 0; });
  }

  private fly(state: 'out' | 'back', to: THREE.Vector3): void {
    this.state = state;
    this.age = 0;
    this.from.copy(this.group.position);
    this.to.copy(to);
    this.long = 0.7 + this.from.distanceTo(this.to) * 0.16;
  }

  /** Off to the barest stone it can see from the hollow. */
  private leave(w: GuestWorld): void {
    let best = 2;
    for (let i = 0; i < 24; i += 1) {
      const x = clamp((i % 3 === 0 ? w.x : this.home.x) + (Math.random() - 0.5) * 15, -REACH + 0.6, REACH - 0.6);
      const v = 1 + Math.random() * (farthest(x) - 1.8);
      if (Math.hypot(x - this.home.x, v - this.home.v) < 2) continue;
      const green = (this.field.coverAt(x, v) + this.field.coverAt(x + 0.8, v) + this.field.coverAt(x - 0.8, v) + this.field.coverAt(x, v + 0.8)) / 4;
      if (green < best) { best = green; this.spot.x = x; this.spot.v = v; }
    }
    this.wall.restAt(this.spot.x, this.spot.v, this.to, this.normal);
    this.fly('out', this.to.clone().addScaledVector(this.normal, 0.16));
  }
}

export class Toad {
  readonly group = new THREE.Group();
  readonly pool = new THREE.Group();
  here = false;
  private readonly body: THREE.Mesh;
  private readonly throat: THREE.Mesh;
  private readonly lids: THREE.Mesh[] = [];
  private readonly spot = new THREE.Vector3();
  private readonly normal = new THREE.Vector3();
  private coming = 0;
  private shown = 0;
  private croakIn = 2;
  private croaking = 0;

  constructor(kit: Kit, private readonly home: Place, private readonly seat: THREE.Vector3, private readonly wall: Wall) {
    const mat = skin(kit, 141, 0.62, 3.2);
    const hide: Tint = (x, y, z) => { const wart = Math.sin(x * 47) * Math.sin(z * 41 + y * 23) > 0.42 ? 0.07 : 0; return y < -0.05 ? [0.44, 0.36, 0.17] : [0.15 + wart, 0.115 + wart * 0.7, 0.035 + wart * 0.3]; };
    this.body = solid([
      part(ball(0, 0, 0, 0.26, 0.17, 0.27).rotateX(-0.28), hide),
      part(ball(0, 0.085, 0.2, 0.19, 0.115, 0.15), hide),
      ...[-1, 1].flatMap((s) => [
        part(ball(s * 0.11, 0.19, 0.22, 0.06, 0.06, 0.06), hide),
        part(ball(s * 0.135, 0.195, 0.245, 0.042, 0.042, 0.042), (x, y) => (Math.abs(y - 0.195) < 0.012 ? [0.02, 0.02, 0.02] : [0.9, 0.42, 0.04])),
        part(ball(s * 0.25, -0.08, -0.1, 0.09, 0.08, 0.17).rotateY(s * 0.25), hide),
        part(ball(s * 0.2, -0.12, 0.17, 0.05, 0.09, 0.05), hide),
        part(ball(s * 0.23, -0.17, 0.23, 0.07, 0.02, 0.07), hide),
      ]),
    ], mat);
    this.throat = solid([part(ball(0, 0, 0, 0.12, 0.075, 0.08), () => [0.6, 0.5, 0.26])], mat);
    this.throat.position.set(0, 0.02, 0.27);
    this.body.add(this.throat);
    for (const s of [-1, 1]) {
      const lid = solid([part(ball(0, 0, 0, 0.047, 0.047, 0.047), hide)], mat);
      lid.position.set(s * 0.133, 0.197, 0.246);
      this.lids.push(lid);
      this.body.add(lid);
    }
    this.group.add(this.body);
    // Its pool: beads of water held in the moss of the hollow, and running over the lip.
    const bead = waterBead(kit, 143);
    const drop = new THREE.SphereGeometry(1, 16, 10);
    for (let i = 0; i < 9; i += 1) {
      const b = new THREE.Mesh(drop, bead);
      const s = 0.05 + ((i * 5) % 4) * 0.022;
      b.position.set(seat.x + (i - 4) * 0.155, seat.y - 0.06 - (i % 3) * 0.05, seat.z + 0.26 + (i % 2) * 0.07);
      b.scale.set(s * 1.3, s * 0.8, s);
      this.pool.add(b);
    }
    this.reset();
  }

  reset(): void { this.here = false; this.shown = 0; this.coming = 0; this.group.visible = false; this.pool.visible = false; }
  arrive(): void { this.here = true; this.coming = 0; }
  /** True once it sits in the hollow and the pool is full. */
  get settled(): boolean { return this.here && this.coming >= 1; }

  update(dt: number, w: GuestWorld, croak: () => void): void {
    this.shown = lerp(this.shown, this.here ? 1 : 0, ease(3, dt));
    this.group.visible = this.shown > 0.02;
    if (!this.group.visible) return;
    this.group.scale.setScalar(this.shown * 1.4);
    // Up from the lane in six slow hops.
    this.coming = Math.min(1, this.coming + dt / 4.5);
    const hops = this.coming * 6;
    const step = clamp((hops % 1) * 1.8 - 0.4, 0, 1);
    const k = this.coming >= 1 ? 1 : (Math.floor(hops) + step) / 6;
    if (this.coming < 1) {
      const v = lerp(0.25, this.home.v - 0.85, k);
      this.wall.restAt(this.home.x + (1 - k) * 2.4, v, this.spot, this.normal);
      this.spot.addScaledVector(this.normal, 0.24);
      this.spot.lerp(this.seat, smooth(0.8, 1, k));
      const jump = Math.sin(Math.PI * step);
      this.spot.y += jump * 0.35;
      this.spot.z += jump * 0.4;
      this.group.position.lerp(this.spot, this.coming < 0.02 ? 1 : ease(22, dt));
      this.group.rotation.set(-0.5 * (1 - k), -0.35 * (1 - k), 0);
    } else {
      this.group.position.lerp(this.seat, ease(8, dt));
      this.group.rotation.set(0, Math.sin(w.clock * 0.23) * 0.3, 0);
    }
    this.pool.visible = this.coming >= 1;
    this.croakIn -= dt;
    const lively = w.rain > 0.2 || w.t > 0.8;
    if (this.coming >= 1 && this.croakIn < 0) { this.croakIn = (lively ? 4 : 11) + Math.random() * 5; this.croaking = 0.9; croak(); }
    this.croaking = Math.max(0, this.croaking - dt);
    const puff = this.croaking > 0 ? 1 + Math.sin(this.croaking * 14) * 0.25 + 0.5 : 1 + Math.sin(w.clock * 6) * 0.05;
    this.throat.scale.setScalar(puff);
    const breath = Math.sin(w.clock * 2.1) * 0.02;
    this.body.scale.set(1 + breath, 1 - breath + step * (this.coming < 1 ? 0.12 : 0), 1);
    const blink = Math.sin(w.clock * 0.9) > 0.985 || Math.sin(w.clock * 0.61 + 2) > 0.99;
    for (const lid of this.lids) lid.scale.setScalar(blink ? 1.08 : 0.86);
  }
}
