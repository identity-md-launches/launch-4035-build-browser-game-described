// The player: the bright growing heart of the moss. A cushion of new leaves
// with a few spore stalks that lean as it creeps, and beads of the water it holds.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { LEAF_NORMAL, tuftGeometry } from './moss';
import { speckle, waterBead } from './textures';
import { clamp, ease, lerp, makeRng } from './util';
import type { Wall } from './wall';

export interface HeartState { x: number; v: number; vx: number; vv: number; water: number; tending: number; rain: number; calm: boolean }

export class Heart {
  readonly group = new THREE.Group();
  /** Where the heart is in the world, and which way the wall faces there. */
  readonly at = new THREE.Vector3();
  readonly normal = new THREE.Vector3(0, 0, 1);
  private readonly body = new THREE.Group();
  private readonly stalks: THREE.Group[] = [];
  private readonly beads: THREE.Mesh[] = [];
  private readonly light = new THREE.PointLight(0xd9ff9a, 0, 5, 1.6);
  private readonly aim = new THREE.Vector3();
  private readonly spot = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private leanX = 0;
  private leanV = 0;
  private swell = 0;
  private clock = 0;
  private spring = 0;
  private springing = 0;
  private flash = 0;
  private readonly leaf: THREE.MeshStandardMaterial;

  constructor(kit: Kit, private readonly wall: Wall) {
    const rand = makeRng(8);
    const mat = new THREE.MeshStandardMaterial({ color: 0x33531a, map: speckle(kit, 4), roughness: 0.95 });
    const mound = new THREE.Mesh(new THREE.SphereGeometry(0.33, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat);
    mound.scale.y = 0.62;
    mound.castShadow = true;
    this.body.add(mound);

    const leaf = new THREE.MeshStandardMaterial({ map: speckle(kit, 5), vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x4c6c10, emissiveIntensity: 0.3 });
    this.leaf = leaf;
    leaf.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <color_fragment>', 'diffuseColor.rgb *= mix( vec3( 0.05, 0.11, 0.015 ), vec3( 0.50, 0.74, 0.10 ), vColor.r );')
        .replace('#include <normal_fragment_begin>', LEAF_NORMAL);
    };
    const count = 170;
    const tufts = new THREE.InstancedMesh(tuftGeometry(11, 6), leaf, count);
    const m = new THREE.Matrix4();
    const n = new THREE.Vector3();
    const size = new THREE.Vector3();
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / count) * 0.98;
      const a = i * 2.39996;
      const r = Math.sqrt(1 - y * y);
      n.set(Math.cos(a) * r, y, Math.sin(a) * r);
      this.spot.set(n.x * 0.33, n.y * 0.33 * 0.62, n.z * 0.33);
      size.setScalar(0.75 + rand() * 0.45);
      this.turn.setFromUnitVectors(this.up, n);
      tufts.setMatrixAt(i, m.compose(this.spot, this.turn, size));
    }
    tufts.castShadow = true;
    tufts.receiveShadow = true;
    this.body.add(tufts);

    const stemMat = new THREE.MeshStandardMaterial({ color: 0xa8502c, map: speckle(kit, 6), roughness: 0.6 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xd08a3a, map: speckle(kit, 7), roughness: 0.45 });
    const cap = new THREE.CapsuleGeometry(0.026, 0.055, 4, 8);
    for (let i = 0; i < 9; i += 1) {
      const stalk = new THREE.Group();
      const a = i * 2.4;
      const r = 0.05 + (i / 9) * 0.17;
      const long = 0.38 + rand() * 0.24;
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(0, long * 0.7, 0), new THREE.Vector3(Math.cos(a) * 0.1, long, Math.sin(a) * 0.1));
      const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 6, 0.008, 5), stemMat);
      stem.castShadow = true;
      const head = new THREE.Mesh(cap, capMat);
      head.position.set(Math.cos(a) * 0.115, long + 0.02, Math.sin(a) * 0.115);
      head.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7);
      head.castShadow = true;
      stalk.add(stem, head);
      stalk.position.set(Math.cos(a) * r, 0.17, Math.sin(a) * r);
      this.stalks.push(stalk);
      this.body.add(stalk);
    }

    const drop = waterBead(kit, 9);
    for (let i = 0; i < 8; i += 1) {
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), drop);
      const a = i * 2.4 + 0.8;
      const r = 0.12 + (i / 8) * 0.24;
      bead.position.set(Math.cos(a) * r, 0.31 - r * 0.42, Math.sin(a) * r);
      this.beads.push(bead);
      this.body.add(bead);
    }
    this.light.position.y = 0.9;
    this.group.add(this.body, this.light);
  }

  /** Answer an action: a quick squash and spring back, and a breath of light. A negative push is a small shake of the head. */
  kick(push: number, colour: number): void {
    this.springing += push * 6;
    this.flash = Math.max(this.flash, Math.abs(push));
    this.light.color.set(colour);
  }

  /** Put the heart down at once, with no easing. */
  place(x: number, v: number): void {
    this.wall.restAt(x, v, this.at, this.normal);
    this.leanX = 0;
    this.leanV = 0;
    this.swell = 0;
    this.spring = 0;
    this.springing = 0;
    this.flash = 0;
  }

  /** dusk is 0 to 1: the heart has a little light of its own once the sun has gone. */
  update(dt: number, s: HeartState, dusk: number): void {
    this.clock += dt;
    this.wall.restAt(s.x, s.v, this.spot, this.aim);
    this.at.lerp(this.spot, ease(14, dt));
    this.normal.lerp(this.aim, ease(6, dt)).normalize();
    this.group.position.copy(this.at).addScaledVector(this.normal, 0.05);
    this.turn.setFromUnitVectors(this.up, this.normal);
    this.group.quaternion.copy(this.turn);
    this.leanX = lerp(this.leanX, clamp(s.vx * 0.2, -0.5, 0.5), ease(5, dt));
    this.leanV = lerp(this.leanV, clamp(s.vv * 0.2, -0.5, 0.5), ease(5, dt));
    this.swell = lerp(this.swell, s.tending, ease(6, dt));
    this.springing += (-this.spring * 210 - this.springing * 13) * dt;
    this.spring = clamp(this.spring + this.springing * dt, -0.3, 0.3);
    this.flash = Math.max(0, this.flash - dt * 1.9);
    const speed = Math.hypot(s.vx, s.vv);
    const breath = s.calm ? 0 : Math.sin(this.clock * (1.6 + speed * 2.2)) * (0.02 + speed * 0.018) + this.swell * Math.sin(this.clock * 7) * 0.035;
    const pulse = breath + this.spring * (s.calm ? 0.3 : 1);
    const wide = (0.92 + s.water * 0.16 + this.swell * 0.16) * (1 + pulse);
    this.body.scale.set(wide * 1.12 + Math.abs(this.leanX) * 0.22, (0.95 + s.water * 0.12 + this.swell * 0.1) * (1 - pulse) * 1.12, wide * 1.12 + Math.abs(this.leanV) * 0.22);
    // Stalks trail behind the way it is going, and nod.
    this.stalks.forEach((stalk, i) => {
      const nod = s.calm ? 0 : Math.sin(this.clock * 1.9 + i * 1.7) * 0.06 + s.rain * Math.sin(this.clock * 11 + i * 2.3) * 0.05;
      stalk.rotation.z = this.leanX * 1.1 + nod;
      stalk.rotation.x = this.leanV * 1.1 + nod * 0.6;
    });
    this.beads.forEach((bead, i) => {
      const want = clamp(s.water * 8 - i, 0, 1);
      const now = lerp(bead.scale.x, Math.max(0.001, want * (0.75 + (i % 3) * 0.2)), ease(8, dt));
      bead.scale.setScalar(now);
      bead.visible = now > 0.03;
    });
    this.leaf.emissiveIntensity = 0.3 + dusk * 0.7;
    this.light.intensity = dusk * 1.1 + this.flash * this.flash * (s.calm ? 1.5 : 6);
  }
}
