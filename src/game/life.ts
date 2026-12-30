// Small lives: butterflies that visit open flowers in the dry, fireflies at
// dusk, and the old things people left in the wall for the moss to find.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Flowers } from './flowers';
import { glow, speckle, stoneSurface } from './textures';
import { clamp, ease, lerp, makeRng, smooth } from './util';
import { farthest, type Place, type Wall } from './wall';

export interface Find { place: Place; name: string; line: string; at: THREE.Vector3; piece: THREE.Group; found: boolean; shine: number }

export function buildFinds(kit: Kit, wall: Wall): { group: THREE.Group; list: Find[] } {
  const group = new THREE.Group();
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9983f, map: speckle(kit, 91), metalness: 0.85, roughness: 0.32 });
  const rock = stoneSurface(kit, 92);
  const fossilMat = new THREE.MeshStandardMaterial({ color: 0xc7b596, map: rock.map, normalMap: rock.normal, roughness: 0.7 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x2f7fae, map: speckle(kit, 93), roughness: 0.08, envMapIntensity: 2.4 });
  const nut = new THREE.MeshStandardMaterial({ color: 0x9a6a34, map: speckle(kit, 94), roughness: 0.45 });
  const cup = new THREE.MeshStandardMaterial({ color: 0x6d5434, map: rock.map, normalMap: rock.normal, roughness: 0.95 });
  const tin = new THREE.MeshStandardMaterial({ color: 0x8e5b3c, map: rock.map, normalMap: rock.normal, metalness: 0.5, roughness: 0.65 });

  const ammonite = new THREE.Group();
  for (let i = 0; i < 46; i += 1) {
    const k = i / 46;
    const a = k * Math.PI * 2 * 2.6;
    const r = 0.36 * Math.exp(-k * 1.9);
    const rib = new THREE.Mesh(new THREE.SphereGeometry(0.115 * Math.exp(-k * 1.7), 8, 6), fossilMat);
    rib.position.set(Math.cos(a) * r, 0.03, Math.sin(a) * r);
    rib.scale.set(1.15, 0.8, 0.5);
    rib.rotation.y = -a + Math.PI / 2;
    ammonite.add(rib);
  }
  const button = new THREE.Group();
  button.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 28), brass), new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 28).rotateX(Math.PI / 2), brass));
  for (const [x, z] of [[0.05, 0.05], [-0.05, 0.05], [0.05, -0.05], [-0.05, -0.05]]) button.add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 8).translate(x, 0.003, z), cup));
  button.rotation.x = 0.2;
  const bead = new THREE.Group();
  bead.add(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.075, 14, 26).rotateX(0.9), blue));
  const acorn = new THREE.Group();
  const seed = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.09, 6, 14), nut);
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), cup);
  hat.position.y = 0.05;
  acorn.add(seed, hat);
  acorn.rotation.set(1.2, 0, 0.4);
  const key = new THREE.Group();
  key.add(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 22).rotateX(Math.PI / 2), tin), new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.5, 8).rotateZ(Math.PI / 2).translate(0.37, 0, 0), tin));
  for (const x of [0.5, 0.58]) key.add(new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.13).translate(x, 0, 0.07), tin));

  const list: Find[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const n = new THREE.Vector3();
  const add = (piece: THREE.Group, x: number, v: number, lift: number, size: number, name: string, line: string) => {
    const at = new THREE.Vector3();
    wall.restAt(x, v, at, n);
    const holder = new THREE.Group();
    holder.add(piece);
    holder.position.copy(at).addScaledVector(n, lift);
    holder.quaternion.setFromUnitVectors(up, n);
    holder.scale.setScalar(size);
    holder.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
    group.add(holder);
    list.push({ place: { x, v }, name, line, at: holder.position, piece: holder, found: false, shine: 0 });
  };
  add(ammonite, -11.9, 5.0, 0.02, 1.15, 'Ammonite', 'An ammonite, older than the hill the wall was cut from.');
  add(button, -4.4, farthest(-4.4) - 0.9, 0.1, 1, 'Brass button', 'A brass button, off the coat of whoever built this.');
  add(bead, 4.6, farthest(4.6) - 1.2, 0.13, 1.1, 'Blue bead', 'A blue glass bead. A magpie must have left it here.');
  add(acorn, 11.6, 0.95, 0.16, 1.2, 'Acorn', 'An acorn, tucked away and forgotten.');
  add(key, 21.3, 2.2, 0.08, 1.15, 'Old key', 'A rusted key. Its door is long gone.');
  return { group, list };
}

export class Butterflies {
  readonly group = new THREE.Group();
  private readonly each: Array<{ body: THREE.Group; left: THREE.Mesh; right: THREE.Mesh; goal: THREE.Vector3; wait: number; phase: number; home: THREE.Vector3; here: number }> = [];

  constructor(kit: Kit, private readonly flowers: Flowers) {
    const wing = new THREE.Shape();
    wing.moveTo(0, -0.02);
    wing.bezierCurveTo(0.05, 0.16, 0.2, 0.2, 0.19, 0.07);
    wing.bezierCurveTo(0.19, 0.0, 0.1, 0.0, 0.1, -0.02);
    wing.bezierCurveTo(0.17, -0.06, 0.12, -0.18, 0.05, -0.13);
    wing.bezierCurveTo(0.02, -0.1, 0, -0.06, 0, -0.02);
    const right = new THREE.ShapeGeometry(wing, 6).rotateX(-Math.PI / 2);
    const left = right.clone().scale(-1, 1, 1);
    const rand = makeRng(66);
    const trunk = new THREE.MeshStandardMaterial({ color: 0x2b211b, map: speckle(kit, 95), roughness: 0.8 });
    for (let i = 0; i < 6; i += 1) {
      const mat = new THREE.MeshStandardMaterial({ color: [0xf4e6a0, 0xf2f0e8, 0x7fa9dc][i % 3], map: speckle(kit, 96), roughness: 0.7, side: THREE.DoubleSide });
      const body = new THREE.Group();
      const l = new THREE.Mesh(left, mat);
      const r = new THREE.Mesh(right, mat);
      l.castShadow = true;
      r.castShadow = true;
      body.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.01, 0.12, 3, 6).rotateX(Math.PI / 2), trunk), l, r);
      const home = new THREE.Vector3((rand() * 2 - 1) * 16, 4 + rand() * 4, 2 + rand() * 3);
      body.position.copy(home);
      this.group.add(body);
      this.each.push({ body, left: l, right: r, goal: home.clone(), wait: rand() * 4, phase: rand() * 6, home, here: 0 });
    }
  }

  /** fair is 0 to 1: they come out when it is bright and dry. */
  update(dt: number, clock: number, fair: number, near: THREE.Vector3): void {
    this.each.forEach((b, i) => {
      const wanted = fair > 0.5 && (i < 2 || this.flowers.opened > i * 6) ? 1 : 0;
      b.here = lerp(b.here, wanted, ease(0.8, dt));
      b.body.visible = b.here > 0.03;
      if (!b.body.visible) return;
      b.body.scale.setScalar(b.here);
      b.wait -= dt;
      const p = b.body.position;
      const away = p.distanceTo(b.goal);
      if (b.wait < 0) {
        b.wait = 4 + Math.random() * 5;
        const spot = this.flowers.opened > 0 && Math.random() < 0.8 ? this.flowers.place(Math.floor(Math.random() * this.flowers.total)) : null;
        if (spot) b.goal.copy(spot);
        else b.goal.set(near.x + (Math.random() - 0.5) * 9, clamp(near.y + (Math.random() - 0.3) * 3, 1, 9), near.z + 0.8 + Math.random() * 2);
      }
      const resting = away < 0.12;
      const speed = Math.min(1.7, away * 1.4 + 0.1);
      if (!resting) {
        const dx = (b.goal.x - p.x) / away;
        const dy = (b.goal.y - p.y) / away;
        const dz = (b.goal.z - p.z) / away;
        const flit = Math.min(1, away) * 0.9;
        p.x += (dx * speed + Math.sin(clock * 3.1 + b.phase) * flit) * dt;
        p.y += (dy * speed + Math.sin(clock * 5.3 + b.phase * 2) * flit) * dt;
        p.z += (dz * speed + Math.cos(clock * 2.7 + b.phase) * flit * 0.6) * dt;
        p.z = Math.max(p.z, p.y < 6.8 ? 0.6 - p.y * 0.04 : -3);
        b.body.rotation.y = Math.atan2(-dx, -dz);
      }
      const flap = resting ? 0.9 + Math.sin(clock * 1.6 + b.phase) * 0.5 : Math.sin(clock * 21 + b.phase) * 1.05 + 0.2;
      b.left.rotation.z = -flap;
      b.right.rotation.z = flap;
    });
  }
}

export class Fireflies {
  readonly points: THREE.Points;
  private readonly pos: THREE.BufferAttribute;
  private readonly col: THREE.BufferAttribute;
  private readonly seed: number[] = [];

  constructor(kit: Kit, private readonly flowers: Flowers) {
    const count = kit.quality === 'low' ? 60 : 150;
    const rand = makeRng(5);
    this.pos = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    this.col = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    for (let i = 0; i < count; i += 1) this.seed.push((rand() * 2 - 1) * 25, 0.5 + rand() * 7.5, (rand() < 0.7 ? 1.2 + rand() * 6 : -4 - rand() * 12), rand() * 6.28);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', this.pos);
    g.setAttribute('color', this.col);
    this.points = new THREE.Points(g, new THREE.PointsMaterial({ map: glow(kit), size: 0.22, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.points.frustumCulled = false;
  }

  update(clock: number, dusk: number): void {
    this.points.visible = dusk > 0.02;
    if (!this.points.visible) return;
    for (let i = 0; i < this.pos.count; i += 1) {
      const x = this.seed[i * 4]; const y = this.seed[i * 4 + 1]; const z = this.seed[i * 4 + 2]; const p = this.seed[i * 4 + 3];
      let fx = x + Math.sin(clock * 0.31 + p) * 1.2;
      let fy = y + Math.sin(clock * 0.47 + p * 2) * 0.6;
      let fz = z + Math.cos(clock * 0.27 + p) * 0.8;
      // Two in three come down to the flowers that have been grown, one to each: a full wall is a lit one.
      const flower = i % 3 > 0 && i * 4 < this.flowers.total ? this.flowers.place(i * 4) : null;
      if (flower) {
        const near = smooth(0.1 + (i % 7) * 0.05, 0.55 + (i % 7) * 0.05, dusk);
        fx = lerp(fx, flower.x + Math.sin(clock * 0.7 + p) * 0.16, near);
        fy = lerp(fy, flower.y + 0.14 + Math.sin(clock * 0.9 + p * 2) * 0.09, near);
        fz = lerp(fz, flower.z + 0.14 + Math.cos(clock * 0.6 + p) * 0.1, near);
      }
      this.pos.setXYZ(i, fx, fy, fz);
      const k = Math.pow(Math.max(0, Math.sin(clock * 0.9 + p * 3)), 2) * dusk * 1.7;
      this.col.setXYZ(i, k, k * 0.92, k * 0.36);
    }
    this.pos.needsUpdate = true;
    this.col.needsUpdate = true;
  }
}
