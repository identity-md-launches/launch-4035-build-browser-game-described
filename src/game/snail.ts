// The snail. It rests until it is found, then follows the green, and three
// times in the day it would like somewhere out of the weather.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { LEAF_NORMAL, type MossField } from './moss';
import { fernFrond, speckle } from './textures';
import { clamp, ease, lerp } from './util';
import { farthest, REACH, topness, type Wall } from './wall';

export const SNAIL_START = { x: -10.6, v: 2.1 };

function shellGeometry(): THREE.BufferGeometry {
  const turns = 2.75;
  const along = 90;
  const around = 14;
  const position: number[] = [];
  const colour: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const outer = new THREE.Color(0xe2b272);
  const band = new THREE.Color(0x7a4526);
  const pale = new THREE.Color(0xf0d9a8);
  const c = new THREE.Color();
  for (let i = 0; i <= along; i += 1) {
    const k = i / along;
    const th = -0.5 + k * turns * Math.PI * 2;
    const shrink = Math.exp(-k * 2.35);
    const ring = 0.235 * shrink;
    const tube = 0.165 * shrink;
    const side = 0.13 * (1 - shrink);
    for (let j = 0; j <= around; j += 1) {
      const a = (j / around) * Math.PI * 2;
      const r = ring + Math.cos(a) * tube;
      position.push(side * 0.55 + Math.sin(a) * tube * 1.05, Math.sin(th + Math.PI) * r * -1, Math.cos(th + Math.PI) * r * -1);
      const stripe = Math.max(0, Math.cos(a * 3 + 0.6)) * 0.85;
      c.copy(outer).lerp(band, stripe).lerp(pale, 0.25 * (1 - k) + 0.12 * Math.sin(k * 160));
      colour.push(c.r, c.g, c.b);
      uv.push(k * 9, j / around);
      if (i < along && j < around) {
        const o = i * (around + 1) + j;
        index.push(o, o + around + 1, o + 1, o + 1, o + around + 1, o + around + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** The soft body, head toward +z. */
function bodyGeometry(): THREE.BufferGeometry {
  const along = 26;
  const around = 14;
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= along; i += 1) {
    const k = i / along;
    const z = -0.52 + k * 1.05;
    const head = Math.max(0, (k - 0.7) / 0.3);
    const wide = 0.15 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + k * 0.92)), 0.55) * (1 - head * 0.22);
    const high = (0.05 + 0.13 * Math.sin(Math.PI * clamp(k * 0.95, 0, 1))) * (1 - head * 0.15);
    const lift = head * head * 0.17;
    for (let j = 0; j <= around; j += 1) {
      const a = (j / around) * Math.PI * 2;
      const y = Math.sin(a);
      position.push(Math.cos(a) * wide * (y < 0 ? 1.25 : 1), lift + (y > 0 ? y * high : y * 0.02) + 0.02, z);
      uv.push(j / around * 2, k * 4);
      if (i < along && j < around) {
        const o = i * (around + 1) + j;
        index.push(o, o + 1, o + around + 1, o + 1, o + around + 2, o + around + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export class Snail {
  readonly group = new THREE.Group();
  readonly at = new THREE.Vector3();
  x = SNAIL_START.x;
  v = SNAIL_START.v;
  met = false;
  /** True while it would like shelter. */
  wanting = false;
  /** How far the shelter over it has grown, 0 to 1. */
  cover = 0;
  private readonly body = new THREE.Group();
  private readonly shell: THREE.Mesh;
  private readonly horns: THREE.Group[] = [];
  private readonly hood = new THREE.Group();
  private readonly fronds: THREE.Mesh[] = [];
  private out = 1;
  private heading = 0;
  private shown = 0;
  private clock = 0;
  private readonly normal = new THREE.Vector3(0, 0, 1);
  private readonly spot = new THREE.Vector3();
  private readonly aim = new THREE.Vector3();
  private readonly ahead = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly basis = new THREE.Matrix4();
  private readonly turn = new THREE.Quaternion();
  private readonly spare = new THREE.Vector3();

  constructor(kit: Kit, private readonly wall: Wall, private readonly field: MossField) {
    const skin = new THREE.MeshStandardMaterial({ color: 0xb59a78, map: speckle(kit, 31), bumpMap: speckle(kit, 32), bumpScale: 1.2, roughness: 0.35 });
    const body = new THREE.Mesh(bodyGeometry(), skin);
    body.castShadow = true;
    body.receiveShadow = true;
    this.body.add(body);
    const dark = new THREE.MeshStandardMaterial({ color: 0x1c1512, map: speckle(kit, 33), roughness: 0.15 });
    for (const [px, long, lean] of [[-0.06, 0.24, -0.28], [0.06, 0.24, 0.28], [-0.05, 0.09, -0.4], [0.05, 0.09, 0.4]]) {
      const horn = new THREE.Group();
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.019, long, 7).translate(0, long / 2, 0), skin);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(long > 0.1 ? 0.024 : 0.013, 10, 8), long > 0.1 ? dark : skin);
      tip.position.y = long;
      stalk.castShadow = true;
      horn.add(stalk, tip);
      horn.position.set(px, long > 0.1 ? 0.25 : 0.18, long > 0.1 ? 0.43 : 0.52);
      horn.rotation.set(long > 0.1 ? 0.45 : 1.15, 0, -lean);
      this.horns.push(horn);
      this.body.add(horn);
    }
    this.shell = new THREE.Mesh(shellGeometry(), new THREE.MeshStandardMaterial({ map: speckle(kit, 34), bumpMap: speckle(kit, 35), bumpScale: 0.8, vertexColors: true, roughness: 0.38, side: THREE.DoubleSide }));
    this.shell.castShadow = true;
    this.shell.receiveShadow = true;
    this.shell.position.z = -0.08;
    this.shell.scale.setScalar(1.12);
    this.group.add(this.body, this.shell);
    this.group.scale.setScalar(1.25);

    // The shelter: young fronds that arch over the shell from both sides.
    const frond = new THREE.PlaneGeometry(0.4, 1.15, 2, 8);
    frond.translate(0, 0.575, 0);
    const p = frond.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      const k = p.getY(i) / 1.15;
      p.setXYZ(i, p.getX(i), Math.sin(k * 1.7) * 0.78, (1 - Math.cos(k * 1.7)) * 0.36 - Math.abs(p.getX(i)) * 0.15);
    }
    for (let i = 0; i < p.count; i += 1) frond.attributes.normal.setXYZ(i, p.getX(i) * 0.6, 1, -0.5);
    const leaf = new THREE.MeshStandardMaterial({ map: fernFrond(kit), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75, emissive: 0x141f06, emissiveIntensity: 0.5 });
    leaf.onBeforeCompile = (shader) => { shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', LEAF_NORMAL); };
    for (let i = 0; i < 11; i += 1) {
      const blade = new THREE.Mesh(frond, leaf);
      const a = (i / 11) * Math.PI * 2;
      blade.position.set(Math.cos(a) * 0.86, -0.05, Math.sin(a) * 0.86);
      blade.rotation.y = -a - Math.PI / 2 + ((i * 37) % 7) * 0.05;
      blade.castShadow = true;
      this.fronds.push(blade);
      this.hood.add(blade);
    }
    this.group.add(this.hood);
  }

  reset(x: number, v: number): void {
    this.x = x;
    this.v = v;
    this.met = false;
    this.wanting = false;
    this.cover = 0;
    this.shown = 0;
    this.out = 0.35;
    this.heading = 0.4;
    this.wall.restAt(x, v, this.at, this.normal);
  }

  /** px, pv: where the heart is. follow is false when the snail should stay put. */
  update(dt: number, px: number, pv: number, calm: boolean): void {
    this.clock += dt;
    const dx = px - this.x;
    const dv = pv - this.v;
    const d = Math.hypot(dx, dv);
    const sheltered = this.cover >= 1;
    const hiding = this.wanting && !sheltered;
    const wantOut = hiding ? 0.12 : this.met ? 1 : 0.35;
    this.out = lerp(this.out, wantOut, ease(2.2, dt));
    let speed = 0;
    if (this.met && !this.wanting && this.cover <= 0 && d > 1.7) {
      // Quick for a snail on moss, slow on bare stone.
      speed = lerp(0.22, 1.15, clamp(this.field.coverAt(this.x, this.v) * 1.3, 0, 1)) * clamp((d - 1.6) * 1.4, 0, 1) * clamp(d / 3, 0.75, 1.6);
      const want = Math.atan2(dv, dx);
      let bend = want - this.heading;
      while (bend > Math.PI) bend -= Math.PI * 2;
      while (bend < -Math.PI) bend += Math.PI * 2;
      this.heading += bend * ease(1.8, dt);
      this.x = clamp(this.x + Math.cos(this.heading) * speed * dt, -REACH, REACH);
      this.v = clamp(this.v + Math.sin(this.heading) * speed * dt, 0.6, farthest(this.x) - 0.2);
    }
    this.wall.restAt(this.x, this.v, this.spot, this.aim);
    this.at.lerp(this.spot, ease(10, dt));
    this.normal.lerp(this.aim, ease(4, dt)).normalize();
    // Face the way it is going, along the stone.
    const over = topness(this.x, this.v);
    this.ahead.set(Math.cos(this.heading), Math.sin(this.heading) * (1 - over), -Math.sin(this.heading) * over);
    this.ahead.addScaledVector(this.normal, -this.ahead.dot(this.normal)).normalize();
    this.side.crossVectors(this.normal, this.ahead);
    this.basis.makeBasis(this.side, this.normal, this.ahead);
    this.turn.setFromRotationMatrix(this.basis);
    this.group.quaternion.slerp(this.turn, ease(6, dt));
    const lift = this.field.coverAt(this.x, this.v) * (0.03 + 0.12 * this.field.lushAt(this.x, this.v));
    this.group.position.copy(this.at).addScaledVector(this.normal, lift + 0.03);
    const ripple = calm ? 0 : Math.sin(this.clock * 5) * 0.03 * clamp(speed * 2, 0, 1);
    this.body.scale.set(0.55 + 0.45 * this.out, 0.5 + 0.5 * this.out, (0.3 + 0.7 * this.out) * (1 + ripple));
    // The shell leans over to one side, so its spiral shows from in front of the wall.
    this.shell.position.y = 0.3 - 0.07 * (1 - this.out);
    this.shell.rotation.z = 0.98 + (calm ? 0 : Math.sin(this.clock * 1.7) * 0.03);
    this.horns.forEach((horn, i) => {
      horn.scale.setScalar(clamp(this.out * 1.6 - 0.5, 0.05, 1));
      if (!calm) horn.rotation.y = Math.sin(this.clock * (0.9 + i * 0.23) + i) * 0.22;
    });
    this.shown = lerp(this.shown, this.cover, ease(5, dt));
    this.hood.visible = this.shown > 0.01;
    this.fronds.forEach((blade, i) => {
      const k = clamp(this.shown * 1.7 - (i % 4) * 0.2, 0.001, 1);
      blade.scale.set(0.4 + 0.6 * k, k, k);
      blade.rotation.x = calm ? 0 : Math.sin(this.clock * 1.1 + i) * 0.03;
    });
  }

  /** Where a marker above the snail goes. */
  above(out: THREE.Vector3): THREE.Vector3 {
    return out.copy(this.group.position).add(this.spare.set(0, 0.9, 0.2));
  }
}
