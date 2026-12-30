// What is about at each hour: mist in the lane at dawn and after rain, a lizard
// on the warm stone at noon, seed fluff on the afternoon wind, swallows hunting
// low before the evening, and shafts of light whenever the sun is low.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { glow, shaft, speckle } from './textures';
import { clamp, ease, lerp, makeRng, smooth } from './util';
import { heightAt, type Wall } from './wall';

/** The names of the hours, for the notices that mark them. */
export interface Moment { t: number; line: string }
export const MOMENTS: Moment[] = [
  { t: 0.375, line: 'The sun climbs and the stone grows warm.' },
  { t: 0.565, line: 'Afternoon. Seed fluff drifts by, and the sky is filling with rain.' },
  { t: 0.765, line: 'The light turns gold. Swallows are hunting over the lane.' },
  { t: 0.905, line: 'Evening dew. The last buds open, and fireflies come to them.' },
];

/** The time on a clock at t: dawn is six in the morning, dusk nine at night. */
export function clockAt(t: number): string {
  const minutes = Math.floor(((6 + t * 15) * 60) / 10) * 10;
  const m = minutes % 60;
  return `${Math.floor(minutes / 60)}:${m < 10 ? '0' : ''}${m}`;
}

export class Hours {
  readonly group = new THREE.Group();
  private readonly mist: THREE.Sprite[] = [];
  private readonly mistMat: THREE.SpriteMaterial;
  /** The mist between the eye and the wall, much thinner. */
  private readonly nearMat: THREE.SpriteMaterial;
  private readonly beams: THREE.Mesh[] = [];
  private readonly beamMat: THREE.MeshBasicMaterial;
  private readonly across = new THREE.Vector3();
  private readonly toward = new THREE.Vector3();
  private readonly basis = new THREE.Matrix4();
  private readonly fluff: THREE.Points;
  private readonly fluffAt: THREE.BufferAttribute;
  private readonly fluffMat: THREE.PointsMaterial;
  private readonly seeds: number[] = [];
  private readonly birds: Array<{ body: THREE.Group; left: THREE.Mesh; right: THREE.Mesh; phase: number; wide: number }> = [];
  private readonly lizard = new THREE.Group();
  private readonly tail: THREE.Mesh;
  private readonly spots: Array<{ at: THREE.Vector3; turn: number }> = [];
  private spot = 0;
  private there = 0;
  private hideFor = 0;
  private run = 0;
  private fluffK = 0;
  private birdK = 0;

  constructor(kit: Kit, wall: Wall) {
    const rand = makeRng(616);
    const soft = glow(kit);
    this.mistMat = new THREE.SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.nearMat = this.mistMat.clone();
    for (let i = 0; i < 18; i += 1) {
      const back = i % 3 < 2;
      const puff = new THREE.Sprite(back ? this.mistMat : this.nearMat);
      puff.position.set((i / 18) * 60 - 30 + rand() * 4, back ? 0.7 + rand() * 0.8 : 0.35, back ? -7 - rand() * 14 : 1.8 + rand() * 1.4);
      puff.scale.set(15 + rand() * 9, back ? 2.6 + rand() * 1.8 : 1.5 + rand() * 0.6, 1);
      this.mist.push(puff);
      this.group.add(puff);
    }

    // Shafts of light, laid along the sun's own direction and turned to face the lane.
    this.beamMat = new THREE.MeshBasicMaterial({ map: shaft(kit), color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const plank = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < 12; i += 1) {
      const beam = new THREE.Mesh(plank, this.beamMat);
      beam.position.set((i - 5.5) * 4.6 + rand() * 2.4, 4.4 + rand() * 2, 0.9 + rand() * 2.2);
      beam.scale.set(1.1 + rand() * 2, 19, 1);
      beam.visible = false;
      this.beams.push(beam);
      this.group.add(beam);
    }

    const count = kit.quality === 'low' ? 60 : 150;
    const g = new THREE.BufferGeometry();
    this.fluffAt = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    g.setAttribute('position', this.fluffAt);
    for (let i = 0; i < count; i += 1) this.seeds.push(rand() * 40, rand() * 8.5 + 0.4, rand() * 11 - 3, rand() * 6.28);
    this.fluffMat = new THREE.PointsMaterial({ map: soft, color: 0xfff6df, size: 0.13, transparent: true, opacity: 0, depthWrite: false });
    this.fluff = new THREE.Points(g, this.fluffMat);
    this.fluff.frustumCulled = false;
    this.group.add(this.fluff);

    // Swallows: a slim body, a forked tail and two swept wings.
    const wing = new THREE.Shape();
    wing.moveTo(0, 0.09);
    wing.quadraticCurveTo(0.4, 0.17, 0.85, -0.2);
    wing.quadraticCurveTo(0.36, -0.01, 0, -0.07);
    const right = new THREE.ShapeGeometry(wing, 6).rotateX(-Math.PI / 2);
    const left = right.clone().scale(-1, 1, 1);
    const trunk = mergeGeometries([
      new THREE.CapsuleGeometry(0.06, 0.24, 4, 8).rotateX(Math.PI / 2).toNonIndexed(),
      new THREE.ConeGeometry(0.035, 0.42, 4).rotateX(Math.PI / 2 + 0.05).rotateY(0.2).translate(0.05, 0, 0.32).toNonIndexed(),
      new THREE.ConeGeometry(0.035, 0.42, 4).rotateX(Math.PI / 2 + 0.05).rotateY(-0.2).translate(-0.05, 0, 0.32).toNonIndexed(),
    ]);
    const navy = new THREE.MeshStandardMaterial({ color: 0x27324f, map: speckle(kit, 161), roughness: 0.45, side: THREE.DoubleSide });
    for (let i = 0; i < 7; i += 1) {
      const body = new THREE.Group();
      const l = new THREE.Mesh(left, navy);
      const r = new THREE.Mesh(right, navy);
      body.add(new THREE.Mesh(trunk, navy), l, r);
      body.visible = false;
      this.group.add(body);
      this.birds.push({ body, left: l, right: r, phase: rand() * 6.28 + i, wide: 9 + rand() * 9 });
    }

    // The lizard, stretched out on a coping stone.
    const hide = new THREE.MeshStandardMaterial({ map: speckle(kit, 162), bumpMap: speckle(kit, 163), bumpScale: 2, vertexColors: true, roughness: 0.55 });
    const paint = (shape: THREE.BufferGeometry): THREE.BufferGeometry => {
      const flat = shape.toNonIndexed();
      const p = flat.attributes.position;
      const c = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i += 1) {
        const stripe = Math.abs(Math.abs(p.getX(i)) - 0.045) < 0.014 && p.getY(i) > 0.05;
        const spot = Math.sin(p.getZ(i) * 60) * Math.sin(p.getX(i) * 90 + 1) > 0.5 ? 0.6 : 1;
        if (stripe) c.set([0.6, 0.52, 0.18], i * 3); else c.set([0.2 * spot, 0.16 * spot, 0.05 * spot], i * 3);
      }
      flat.setAttribute('color', new THREE.BufferAttribute(c, 3));
      return flat;
    };
    const legs: THREE.BufferGeometry[] = [];
    for (const [x, z, a] of [[-1, 0.15, 0.6], [1, 0.15, -0.6], [-1, -0.12, -0.5], [1, -0.12, 0.5]]) legs.push(paint(new THREE.CapsuleGeometry(0.017, 0.13, 3, 6).rotateZ(Math.PI / 2 - x * 0.35).translate(x * 0.1, 0.03, 0).rotateY(a).translate(0, 0, z)));
    const body = new THREE.Mesh(mergeGeometries([
      paint(new THREE.SphereGeometry(1, 14, 10).scale(0.075, 0.055, 0.24).translate(0, 0.06, 0)),
      paint(new THREE.SphereGeometry(1, 12, 10).scale(0.056, 0.045, 0.1).translate(0, 0.09, 0.27)), ...legs,
    ]), hide);
    const tailGeo = new THREE.CylinderGeometry(0.045, 0.004, 0.56, 7, 8).rotateX(Math.PI / 2).translate(0, 0.05, -0.28);
    const tp = tailGeo.attributes.position;
    for (let i = 0; i < tp.count; i += 1) { const k = clamp(-tp.getZ(i) / 0.56, 0, 1); tp.setX(i, tp.getX(i) + Math.sin(k * 3.4) * 0.1 * k); tp.setY(i, tp.getY(i) - k * 0.03); }
    this.tail = new THREE.Mesh(paint(tailGeo), hide);
    this.tail.position.z = -0.19;
    this.lizard.add(body, this.tail);
    for (const mesh of [body, this.tail]) { mesh.castShadow = true; mesh.receiveShadow = true; }
    this.lizard.visible = false;
    this.group.add(this.lizard);
    const n = new THREE.Vector3();
    for (const x of [-12.5, -1.5, 6.2, 14.5]) {
      const at = new THREE.Vector3();
      wall.restAt(x, heightAt(x) + 0.35, at, n);
      at.addScaledVector(n, 0.02);
      this.spots.push({ at, turn: 1.2 + rand() * 0.7 });
    }
  }

  reset(): void { this.there = 0; this.hideFor = 0; this.run = 0; this.spot = 1; this.fluffK = 0; this.birdK = 0; }

  /** near is where the heart is; dawn mist, noon lizard, afternoon fluff and evening swallows all follow t. */
  update(dt: number, clock: number, t: number, rain: number, wet: number, near: THREE.Vector3, calm: boolean, sky: { direction: THREE.Vector3; sun: THREE.Color; haze: THREE.Color; clear: number }): void {
    const early = smooth(0.17, 0.02, t);
    const late = smooth(0.9, 1, t) * 0.55;
    this.mistMat.opacity = lerp(this.mistMat.opacity, Math.max(early * 0.34, late * 0.4, wet * (1 - rain) * 0.2), ease(0.6, dt));
    this.mistMat.color.copy(sky.haze).multiplyScalar(1.15);
    this.nearMat.color.copy(this.mistMat.color);
    this.nearMat.opacity = this.mistMat.opacity * 0.42;
    // Low sun and clear air: the light shows in the damp.
    const low = Math.max(smooth(0.26, 0.05, t), smooth(0.72, 0.82, t) * smooth(0.985, 0.92, t));
    // Not while it is right on the horizon, when they would lie flat along the wall and only blur it.
    const slant = smooth(0.12, 0.42, sky.direction.y);
    this.beamMat.opacity = lerp(this.beamMat.opacity, low * slant * sky.clear * 0.13, ease(0.8, dt));
    this.beamMat.color.copy(sky.sun);
    const lit = this.beamMat.opacity > 0.004;
    this.across.crossVectors(sky.direction, this.toward.set(0, 0.12, 1)).normalize();
    this.toward.crossVectors(this.across, sky.direction).normalize();
    this.basis.makeBasis(this.across, sky.direction, this.toward);
    this.beams.forEach((beam, i) => {
      beam.visible = lit;
      if (!lit) return;
      beam.quaternion.setFromRotationMatrix(this.basis);
      beam.scale.x = (1.1 + ((i * 7) % 5) * 0.42) * (1 + (calm ? 0 : Math.sin(clock * 0.23 + i * 2.1) * 0.22));
    });
    this.mist.forEach((puff, i) => { puff.position.x += dt * (0.12 + (i % 3) * 0.06); if (puff.position.x > 32) puff.position.x = -32; puff.visible = this.mistMat.opacity > 0.01; });


    // A few motes hang in the air on any dry hour; in the afternoon there is seed fluff everywhere.
    this.fluffK = lerp(this.fluffK, Math.max(smooth(0.45, 0.55, t) * smooth(0.8, 0.72, t), 0.32 * smooth(1, 0.92, t)) * (1 - rain), ease(0.7, dt));
    this.fluff.visible = this.fluffK > 0.02;
    this.fluffMat.opacity = this.fluffK * 0.9;
    if (this.fluff.visible) {
      for (let i = 0; i < this.fluffAt.count; i += 1) {
        const o = i * 4;
        this.seeds[o] += dt * (0.7 + Math.sin(clock * 0.4 + this.seeds[o + 3]) * 0.35);
        const x = (((this.seeds[o] - near.x) % 40) + 60) % 40 - 20 + near.x;
        this.fluffAt.setXYZ(i, x, this.seeds[o + 1] + Math.sin(clock * 0.8 + this.seeds[o + 3]) * 0.4, this.seeds[o + 2] + Math.cos(clock * 0.5 + this.seeds[o + 3]) * 0.5);
      }
      this.fluffAt.needsUpdate = true;
    }

    this.birdK = lerp(this.birdK, smooth(0.74, 0.79, t) * smooth(0.97, 0.92, t) * (rain > 0.5 ? 0.3 : 1), ease(0.5, dt));
    this.birds.forEach((b, i) => {
      b.body.visible = this.birdK > (i + 0.5) / this.birds.length;
      if (!b.body.visible) return;
      const a = clock * (0.34 + (i % 3) * 0.05) + b.phase;
      const x = near.x + Math.sin(a) * b.wide;
      const y = 8.6 + Math.sin(a * 1.7 + b.phase) * 2.2 + (i % 3);
      const z = -11 + Math.cos(a * 1.31) * 7;
      const p = b.body.position;
      const dx = x - p.x;
      const dy = y - p.y;
      const dz = z - p.z;
      const far = Math.hypot(dx, dz) || 1;
      p.set(x, y, z);
      b.body.rotation.set(clamp(dy / far, -0.7, 0.7), Math.atan2(-dx, -dz), Math.cos(a) * 0.6, 'YXZ');
      const flap = Math.sin(clock * 9 + b.phase) > -0.2 ? Math.sin(clock * 19 + b.phase) * 0.55 : 0.12;
      b.left.rotation.z = -flap;
      b.right.rotation.z = flap;
    });

    // The lizard comes out for the noon sun, and slips away when anything comes close.
    const basking = t > 0.36 && t < 0.6 && rain < 0.05;
    this.hideFor -= dt;
    const at = this.spots[this.spot];
    const close = at.at.distanceTo(near) < 2.3;
    if (basking && close && this.there > 0.5 && this.run <= 0) { this.run = 0.7; this.hideFor = 6; }
    if (this.run > 0) this.run = Math.max(0, this.run - dt);
    const out = basking && this.hideFor < 0 && !close;
    if (this.there < 0.02 && this.run <= 0) {
      // Next time, on whichever warm stone is nearest without being underfoot.
      let best = 99;
      this.spots.forEach((s, i) => { const d = s.at.distanceTo(near); if (d > 3 && d < best) { best = d; this.spot = i; } });
    }
    this.there = lerp(this.there, out || this.run > 0 ? 1 : 0, ease(this.run > 0 ? 9 : 3, dt));
    this.lizard.visible = this.there > 0.02;
    if (this.lizard.visible) {
      const s = this.spots[this.spot];
      const gone = this.hideFor > 0 ? 0.7 - this.run : 0;
      this.lizard.position.set(s.at.x + Math.sin(s.turn) * gone * 2.6, s.at.y + 0.02, s.at.z + Math.cos(s.turn) * gone * 2.6 - gone * 1.5);
      this.lizard.rotation.y = s.turn + (gone > 0 && !calm ? Math.sin(clock * 34) * 0.16 : 0);
      this.lizard.scale.setScalar(1.5 * this.there);
      this.tail.rotation.y = Math.sin(clock * (gone > 0 ? 30 : 0.8)) * (gone > 0 ? 0.3 : 0.14);
    }
  }
}
