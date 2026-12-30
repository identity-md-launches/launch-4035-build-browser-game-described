// The flowers: buds set on the moss, which open when it rains.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { LEAF_NORMAL, type MossField, type MossUniforms } from './moss';
import { speckle } from './textures';
import { ease, makeRng } from './util';
import type { Wall } from './wall';

const MOST = 900;
const COLOURS = [0xffffff, 0xfff1f6, 0xf6b9d2, 0xffe27a, 0xc9b6ff, 0x9fc8ff];

interface Flower { x: number; v: number; open: number; opening: boolean; wait: number; size: number; matrix: THREE.Matrix4; at: THREE.Vector3 }

function petals(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 5; i += 1) {
    const g = new THREE.CircleGeometry(0.05, 9);
    g.scale(0.72, 1, 1);
    g.translate(0, 0.055, 0);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k += 1) p.setZ(k, p.getY(k) * p.getY(k) * 2.6 - Math.abs(p.getX(k)) * 0.16);
    g.rotateX(-Math.PI / 2);
    g.rotateY((i * Math.PI * 2) / 5);
    parts.push(g);
  }
  const all = mergeGeometries(parts);
  const n = all.attributes.normal;
  for (let i = 0; i < n.count; i += 1) n.setXYZ(i, all.attributes.position.getX(i) * 4, 1, all.attributes.position.getZ(i) * 4);
  return all;
}

export class Flowers {
  readonly group = new THREE.Group();
  private readonly list: Flower[] = [];
  private readonly heads: THREE.InstancedMesh;
  private readonly middles: THREE.InstancedMesh;
  private readonly stems: THREE.InstancedMesh;
  private readonly opens = new THREE.InstancedBufferAttribute(new Float32Array(MOST), 1);
  private rand = makeRng(1);
  private readonly normal = new THREE.Vector3();
  private readonly point = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private readonly spin = new THREE.Quaternion();
  private readonly size = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private readonly tint = new THREE.Color();
  private readonly glow = { value: 0 };
  /** How many have opened. */
  opened = 0;

  constructor(kit: Kit, private readonly wall: Wall, private readonly field: MossField, u: MossUniforms) {
    const sway = `
      float bend = sin( uTime * 1.6 + instanceMatrix[3][0] * 2.1 + instanceMatrix[3][1] * 1.3 ) * 0.16;
      transformed.x += bend * transformed.y;`;
    const petal = new THREE.MeshStandardMaterial({ color: 0xdcd8d8, map: speckle(kit, 61), roughness: 0.6, side: THREE.DoubleSide });
    petal.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = u.uTime;
      shader.uniforms.uGlow = this.glow;
      shader.vertexShader = `attribute float aOpen;\nvarying float vOpen;\nuniform float uTime;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
      vOpen = aOpen;
      float far = length( transformed.xz );
      transformed.xz *= mix( 0.22, 1.0, aOpen );
      transformed.y += ( 1.0 - aOpen ) * far * 0.85 + 0.27;
      ${sway}`);
      shader.fragmentShader = `uniform float uGlow;\nvarying float vOpen;\n${shader.fragmentShader}`
        .replace('#include <normal_fragment_begin>', LEAF_NORMAL)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uGlow * vOpen;');
    };
    const wave = (shader: { uniforms: Record<string, THREE.IUniform>; vertexShader: string }) => {
      shader.uniforms.uTime = u.uTime;
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>\n${sway}`);
    };
    const middle = new THREE.MeshStandardMaterial({ color: 0xf2b632, map: speckle(kit, 62), roughness: 0.7 });
    middle.onBeforeCompile = wave;
    const stem = new THREE.MeshStandardMaterial({ color: 0x7d9a3c, map: speckle(kit, 63), roughness: 0.8 });
    stem.onBeforeCompile = wave;
    const geometry = petals();
    geometry.setAttribute('aOpen', this.opens);
    this.heads = new THREE.InstancedMesh(geometry, petal, MOST);
    this.middles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.021, 7, 4).scale(1, 0.7, 1).translate(0, 0.277, 0), middle, MOST);
    this.stems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.005, 0.008, 0.27, 4, 3, true).translate(0, 0.135, 0), stem, MOST);
    for (const mesh of [this.heads, this.middles, this.stems]) {
      mesh.frustumCulled = false;
      mesh.receiveShadow = true;
      mesh.count = 0;
      this.group.add(mesh);
    }
    this.heads.castShadow = true;
    this.heads.setColorAt(0, this.tint.set(0xffffff));
  }

  clear(seed: number): void {
    this.list.length = 0;
    this.opened = 0;
    this.rand = makeRng(seed);
    for (const mesh of [this.heads, this.middles, this.stems]) mesh.count = 0;
  }

  get buds(): number { return this.list.length - this.opened; }
  get full(): boolean { return this.list.length >= MOST; }
  get total(): number { return this.list.length; }

  /** A place where a flower is, for a butterfly to visit. */
  place(index: number): THREE.Vector3 | null {
    return this.list.length > 0 ? this.list[index % this.list.length].at : null;
  }

  /** How many open flowers stand within reach of a place. */
  openNear(x: number, v: number, reach: number): number {
    let n = 0;
    for (const f of this.list) if (f.opening && Math.hypot(f.x - x, f.v - v) < reach) n += 1;
    return n;
  }

  /** How many flowers, open or in bud, stand within reach of a place. */
  allNear(x: number, v: number, reach: number): number {
    let n = 0;
    for (const f of this.list) if (Math.hypot(f.x - x, f.v - v) < reach) n += 1;
    return n;
  }

  /** Any flower that is open, or is still a bud, within reach of a place; null if there is none. */
  pick(open: boolean, x: number, v: number, reach: number): { x: number; v: number; at: THREE.Vector3 } | null {
    const from = Math.floor(Math.random() * Math.max(1, this.list.length));
    for (let i = 0; i < this.list.length; i += 1) {
      const f = this.list[(from + i) % this.list.length];
      if (f.opening === open && Math.hypot(f.x - x, f.v - v) < reach) return f;
    }
    return null;
  }

  /** Open up to `most` buds round a place, whatever the weather. Returns how many there were. */
  wake(x: number, v: number, reach: number, most: number): number {
    let n = 0;
    for (const f of this.list) {
      if (n >= most) break;
      if (f.opening || Math.hypot(f.x - x, f.v - v) > reach) continue;
      f.opening = true;
      this.opened += 1;
      n += 1;
    }
    return n;
  }

  /** Set up to `count` buds on moss around a point. Returns how many found room. */
  bud(x: number, v: number, reach: number, count: number): number {
    let made = 0;
    for (let tries = 0; tries < count * 9 && made < count && this.list.length < MOST; tries += 1) {
      const a = this.rand() * Math.PI * 2;
      const r = Math.sqrt(this.rand()) * reach;
      const fx = x + Math.cos(a) * r;
      const fv = v + Math.sin(a) * r;
      if (this.field.coverAt(fx, fv) < 0.5) continue;
      if (this.list.some((f) => Math.hypot(f.x - fx, f.v - fv) < 0.2)) continue;
      this.wall.stoneAt(fx, fv, this.point, this.normal);
      this.normal.y += 0.75;
      this.normal.normalize();
      this.turn.setFromUnitVectors(this.up, this.normal).multiply(this.spin.setFromAxisAngle(this.up, this.rand() * 6.28));
      const size = 0.85 + this.rand() * 0.75;
      const index = this.list.length;
      const flower: Flower = { x: fx, v: fv, open: 0, opening: false, wait: this.rand() * 1.4 + made * 0.07, size: 0.001, matrix: new THREE.Matrix4(), at: this.point.clone().addScaledVector(this.normal, 0.32 * size) };
      flower.matrix.compose(this.point, this.turn, this.size.setScalar(size));
      // Flowers near each other share a colour, so they grow in drifts.
      const drift = Math.sin(fx * 1.3) + Math.sin(fv * 2.1 + fx * 0.4);
      const pick = Math.floor((((drift + 2) / 4) * COLOURS.length + this.rand() * 1.2) % COLOURS.length);
      this.heads.setColorAt(index, this.tint.set(COLOURS[pick]));
      if (this.heads.instanceColor) this.heads.instanceColor.needsUpdate = true;
      this.list.push(flower);
      made += 1;
    }
    return made;
  }

  /** dusk is 0 to 1: open petals hold a little light when the sun has gone. */
  light(dusk: number): void { this.glow.value = dusk * 0.62; }

  /** Opens buds while `open` is true, and calls `opening` where each one is. */
  update(dt: number, open: boolean, opening: (at: THREE.Vector3) => void): number {
    let burst = 0;
    const grown = new THREE.Matrix4();
    const scale = new THREE.Vector3();
    this.list.forEach((f, i) => {
      if (open && !f.opening) {
        f.wait -= dt;
        if (f.wait <= 0) { f.opening = true; this.opened += 1; burst += 1; opening(f.at); }
      }
      const settled = f.size > 0.999 && (f.open > 0.999 || !f.opening);
      if (settled && i < this.heads.count) return;
      f.size += (1 - f.size) * ease(3.2, dt);
      if (1 - f.size < 0.001) f.size = 1;
      if (f.opening) { f.open += (1 - f.open) * ease(2.2, dt); if (1 - f.open < 0.001) f.open = 1; }
      this.opens.setX(i, f.open);
      const s = f.size * (0.62 + 0.38 * f.open);
      grown.copy(f.matrix).scale(scale.set(s, s, s));
      this.heads.setMatrixAt(i, grown);
      this.middles.setMatrixAt(i, grown);
      this.stems.setMatrixAt(i, grown);
      this.opens.needsUpdate = true;
      for (const mesh of [this.heads, this.middles, this.stems]) mesh.instanceMatrix.needsUpdate = true;
    });
    for (const mesh of [this.heads, this.middles, this.stems]) mesh.count = this.list.length;
    return burst;
  }
}
