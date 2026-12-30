// What is around the wall: turf, ferns, an oak, the lane with its puddle, the
// meadow beyond, a hedge, hills, and a cottage whose window lights at dusk.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { LEAF_NORMAL, type MossUniforms } from './moss';
import { barkSurface, fernFrond, glow, groundSurface, leafSpray, speckle, stoneSurface } from './textures';
import { lerp, makeRng, Noise, smooth } from './util';
import { SPAN } from './wall';

const land = new Noise(128, 5, 4, 900);

/** The height of the ground. Flat by the wall, rolling farther off. */
export function groundAt(x: number, z: number): number {
  const off = z < 0 ? -z - 4 : z - 9;
  const far = smooth(0, 60, off);
  return (land.at(x * 0.012, z * 0.012) - 0.42) * 17 * far + (land.at(x * 0.09, z * 0.09) - 0.5) * 0.3 * smooth(-4, 6, off) - (z > 0 ? 0 : 0.02);
}

export interface Garden {
  group: THREE.Group;
  /** Draw only this share of the grass and meadow flowers. */
  thin(share: number): void;
  update(dusk: number, wet: number): void;
}

function instanced(geometry: THREE.BufferGeometry, material: THREE.Material, list: THREE.Matrix4[], shadow: boolean): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, Math.max(1, list.length));
  list.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.count = list.length;
  mesh.computeBoundingSphere();
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  return mesh;
}

function windy(material: THREE.MeshStandardMaterial, u: MossUniforms, amount: number, soft = true): void {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = u.uTime;
    shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
      float gust = sin( uTime * 1.3 + instanceMatrix[3][0] * 0.45 + instanceMatrix[3][2] * 0.3 ) + 0.4 * sin( uTime * 3.1 + instanceMatrix[3][0] );
      transformed.x += gust * ${amount.toFixed(3)} * position.y;
      transformed.z += gust * ${(amount * 0.5).toFixed(3)} * position.y;`);
    if (soft) shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', LEAF_NORMAL);
  };
}

function oak(kit: Kit, u: MossUniforms, seed: number, tall: number): THREE.Group {
  const rand = makeRng(seed);
  const group = new THREE.Group();
  const bark = barkSurface(kit, seed);
  bark.map.repeat.set(2, 5);
  bark.normal.repeat.set(2, 5);
  const wood = new THREE.MeshStandardMaterial({ map: bark.map, normalMap: bark.normal, roughness: 0.95 });
  const parts: THREE.BufferGeometry[] = [];
  const ends: THREE.Vector3[] = [];
  const limb = (from: THREE.Vector3, toward: THREE.Vector3, long: number, thick: number, depth: number) => {
    const mid = from.clone().addScaledVector(toward, long * 0.5).add(new THREE.Vector3((rand() - 0.5) * long * 0.2, 0, (rand() - 0.5) * long * 0.2));
    const end = from.clone().addScaledVector(toward, long);
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([from, mid, end]), 7, 1, 8);
    const p = tube.attributes.position;
    const curve = new THREE.CatmullRomCurve3([from, mid, end]);
    const c = new THREE.Vector3();
    const w = new THREE.Vector3();
    for (let i = 0; i <= 7; i += 1) {
      curve.getPointAt(i / 7, c);
      const r = thick * lerp(1, 0.6, i / 7) * (depth === 0 ? 1 + 0.6 * Math.pow(1 - i / 7, 4) : 1);
      for (let j = 0; j <= 8; j += 1) {
        w.fromBufferAttribute(p, i * 9 + j).sub(c).multiplyScalar(r).add(c);
        p.setXYZ(i * 9 + j, w.x, w.y, w.z);
      }
    }
    parts.push(tube);
    if (depth >= 3) { ends.push(end); return; }
    if (depth === 2) ends.push(end);
    const forks = depth === 0 ? 5 : 3;
    for (let f = 0; f < forks; f += 1) {
      const a = (f / forks) * Math.PI * 2 + rand() * 1.2;
      const spread = depth === 0 ? 0.75 : 0.7;
      const dir = toward.clone().multiplyScalar(0.75).add(new THREE.Vector3(Math.cos(a) * spread, 0.18 + rand() * 0.25, Math.sin(a) * spread)).normalize();
      limb(end, dir, long * (0.52 + rand() * 0.2), thick * 0.52, depth + 1);
    }
  };
  limb(new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(0.05, 1, 0.02).normalize(), tall * 0.42, tall * 0.042, 0);
  const trunk = new THREE.Mesh(mergeGeometries(parts), wood);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);
  const card = new THREE.PlaneGeometry(1, 1);
  const crown = new THREE.Vector3(0, tall * 0.72, 0);
  const leaves = new THREE.MeshStandardMaterial({ map: leafSpray(kit, seed + 1), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 });
  leaves.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = u.uTime;
    shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`
      .replace('#include <beginnormal_vertex>', `vec3 objectNormal = normalize( inverse( mat3( instanceMatrix ) ) * normalize( instanceMatrix[3].xyz - vec3( ${crown.x.toFixed(1)}, ${(crown.y - tall * 0.15).toFixed(1)}, ${crown.z.toFixed(1)} ) ) );`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  transformed.x += sin( uTime * 1.6 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][1] ) * 0.05;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', LEAF_NORMAL);
  };
  const list: THREE.Matrix4[] = [];
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const s = new THREE.Vector3();
  const per = kit.quality === 'low' ? 5 : 9;
  for (const end of ends) {
    for (let i = 0; i < per; i += 1) {
      const at = new THREE.Vector3(rand() - 0.5, (rand() - 0.5) * 0.7, rand() - 0.5).multiplyScalar(tall * 0.21).add(end);
      list.push(new THREE.Matrix4().compose(at, q.setFromEuler(e.set(rand() * 6, rand() * 6, rand() * 6)), s.setScalar(tall * (0.085 + rand() * 0.06))));
    }
  }
  group.add(instanced(card, leaves, list, true));
  return group;
}

export function buildGarden(kit: Kit, u: MossUniforms): Garden {
  const group = new THREE.Group();
  const rand = makeRng(404);
  const sown: Array<{ mesh: THREE.InstancedMesh; full: number }> = [];
  const sow = (mesh: THREE.InstancedMesh): THREE.InstancedMesh => { sown.push({ mesh, full: mesh.count }); return mesh; };
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const put = (x: number, y: number, z: number, turn: number, sx: number, sy: number, sz: number, tip = 0): THREE.Matrix4 =>
    m.compose(p.set(x, y, z), q.setFromEuler(e.set(tip, turn, tip * 0.4)), s.set(sx, sy, sz)).clone();

  // The ground, finest near the wall.
  const soil = groundSurface(kit, 41);
  soil.map.repeat.set(180, 180);
  soil.normal.repeat.set(180, 180);
  const plane = new THREE.PlaneGeometry(2, 2, 110, 110).rotateX(-Math.PI / 2);
  const gp = plane.attributes.position;
  const tone = new Float32Array(gp.count * 3);
  for (let i = 0; i < gp.count; i += 1) {
    const x = Math.sign(gp.getX(i)) * Math.pow(Math.abs(gp.getX(i)), 2) * 210;
    const z = Math.sign(gp.getZ(i)) * Math.pow(Math.abs(gp.getZ(i)), 2) * 210;
    gp.setXYZ(i, x, groundAt(x, z), z);
    plane.attributes.uv.setXY(i, x / 420, z / 420);
    // Drifts of richer and drier turf, bare earth in the lane, and shade where the ground meets the wall.
    const drift = land.at(x * 0.031 + 0.3, z * 0.031);
    const off = z > 0 ? z - 0.8 * Math.sin(x * 0.11) - 0.2 : -z - 3;
    const shade = Math.abs(x) > SPAN + 2 ? 1 : lerp(0.34, 1, smooth(-0.2, 1.9, off));
    const lane = smooth(1.8, 0.6, Math.abs(z - 7.2 - Math.sin(x * 0.2) * 0.5));
    tone[i * 3] = lerp(lerp(1.0, 1.4, drift), 1.5, lane) * shade;
    tone[i * 3 + 1] = lerp(lerp(1.05, 1.32, drift), 1.12, lane) * shade;
    tone[i * 3 + 2] = lerp(lerp(1.0, 0.98, drift), 1.05, lane) * shade;
  }
  plane.setAttribute('color', new THREE.BufferAttribute(tone, 3));
  plane.computeVertexNormals();
  const ground = new THREE.Mesh(plane, new THREE.MeshStandardMaterial({ map: soil.map, normalMap: soil.normal, vertexColors: true, roughness: 0.96 }));
  ground.receiveShadow = true;
  group.add(ground);

  // Turf: short against the wall so that it never hides the stone, long in the meadow.
  const blade = (wide: number, tall: number, turn: number, lean: number): THREE.BufferGeometry => {
    const g = new THREE.PlaneGeometry(wide, tall, 1, 2).translate(0, tall / 2, 0);
    const b = g.attributes.position;
    for (let i = 0; i < b.count; i += 1) {
      const k = b.getY(i) / tall;
      b.setXYZ(i, b.getX(i) * (1 - k * 0.92), b.getY(i), k * k * lean);
    }
    const n = g.attributes.normal;
    for (let i = 0; i < n.count; i += 1) n.setXYZ(i, 0, 1, 0.25);
    const c = new Float32Array(b.count * 3);
    for (let i = 0; i < b.count; i += 1) { const k = b.getY(i) / tall; c.set([0.28 + k * 0.72, 0.34 + k * 0.66, 0.2 + k * 0.5], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g.rotateY(turn).translate(Math.cos(turn * 3) * 0.05, 0, Math.sin(turn * 3) * 0.05);
  };
  const clump = mergeGeometries([0, 1, 2, 3, 4, 5].map((k) => blade(0.055, 0.32 + (k % 3) * 0.1, k * 0.9, 0.08 + (k % 4) * 0.05)));
  const grassMat = new THREE.MeshStandardMaterial({ color: 0xa6cc58, map: speckle(kit, 42), vertexColors: true, roughness: 0.9, side: THREE.DoubleSide });
  windy(grassMat, u, 0.09);
  const near: THREE.Matrix4[] = [];
  const back: THREE.Matrix4[] = [];
  for (let i = 0; i < 5400; i += 1) {
    const x = (rand() * 2 - 1) * 34;
    const z = 0.7 + Math.pow(rand(), 0.8) * 15;
    const lane = smooth(1.9, 1.2, Math.abs(z - 7.2 - Math.sin(x * 0.2) * 0.5));
    if (rand() < lane * 0.96) continue;
    const k = z < 1.5 ? 0.62 : 0.8 + rand() * 0.5;
    near.push(put(x, groundAt(x, z) - 0.02, z, rand() * 6.3, k, k * (0.7 + rand() * 0.6), k));
  }
  for (let i = 0; i < 5600; i += 1) {
    const x = (rand() * 2 - 1) * 46;
    const z = -4 - Math.pow(rand(), 1.4) * 42;
    const k = 1.3 + rand() * 1.4;
    back.push(put(x, groundAt(x, z) - 0.04, z, rand() * 6.3, k, k * (0.9 + rand() * 0.9), k));
  }
  // In lengths along the wall, so that what is out of view costs nothing.
  const lengths = (list: THREE.Matrix4[], count: number, half: number): void => {
    for (let k = 0; k < count; k += 1) {
      const from = -half + (k * half * 2) / count;
      const piece = list.filter((one) => one.elements[12] >= from && one.elements[12] < from + (half * 2) / count);
      if (piece.length > 0) group.add(sow(instanced(clump, grassMat, piece, false)));
    }
  };
  lengths(near, 7, 34);
  lengths(back, 5, 46);

  // Meadow flowers behind the wall.
  const daisy = mergeGeometries([0, 1, 2, 3, 4].map((k) => new THREE.CircleGeometry(0.07, 6).scale(0.6, 1, 1).translate(0, 0.07, 0).rotateX(-1.2).rotateY(k * 1.2566).translate(0, 0.95, 0)));
  for (const [tone, count] of [[0xfdf6ea, 520], [0xe8a13c, 260], [0xc26a8e, 260]]) {
    const list: THREE.Matrix4[] = [];
    for (let i = 0; i < count; i += 1) {
      const cx = (rand() * 2 - 1) * 40;
      const z = -4.5 - Math.pow(rand(), 1.3) * 34;
      const x = cx + Math.sin(z + cx) * 2;
      const k = 0.9 + rand() * 0.7;
      list.push(put(x, groundAt(x, z), z, rand() * 6, k, k, k, (rand() - 0.5) * 0.3));
    }
    const mat = new THREE.MeshStandardMaterial({ color: tone, map: speckle(kit, 43), roughness: 0.7, side: THREE.DoubleSide });
    windy(mat, u, 0.06);
    group.add(sow(instanced(daisy, mat, list, false)));
  }

  // Ferns at the foot of the wall and along the lane.
  const frond = new THREE.PlaneGeometry(0.42, 1.5, 2, 9).translate(0, 0.75, 0);
  const fp = frond.attributes.position;
  for (let i = 0; i < fp.count; i += 1) {
    const k = fp.getY(i) / 1.5;
    fp.setXYZ(i, fp.getX(i), Math.sin(k * 2.1) * 0.82, (1 - Math.cos(k * 2.1)) * 0.68 - Math.abs(fp.getX(i)) * 0.25);
  }
  for (let i = 0; i < fp.count; i += 1) frond.attributes.normal.setXYZ(i, fp.getX(i) * 0.6, 1, 0.35);
  const fernMat = new THREE.MeshStandardMaterial({ map: fernFrond(kit), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85 });
  windy(fernMat, u, 0.05);
  const fronds: THREE.Matrix4[] = [];
  const spots: number[][] = [[-22.8, 1.5, 1.15], [-20.7, 1.35, 0.7], [-12.6, 1.2, 0.62], [-4.0, 1.35, 0.7], [0.9, 1.3, 0.55], [7.0, 1.6, 0.78], [11.6, 1.7, 0.6], [16.4, 1.8, 0.7], [22.6, 1.8, 1.1], [24.4, 2.2, 1.2]];
  for (let i = 0; i < 16; i += 1) spots.push([(rand() * 2 - 1) * 30, 10.5 + rand() * 7, 1 + rand() * 0.6]);
  for (let i = 0; i < 22; i += 1) spots.push([(rand() * 2 - 1) * 26, -4.6 - rand() * 9, 1 + rand() * 0.6]);
  for (const [x, z, k] of spots) {
    for (let f = 0; f < 11; f += 1) fronds.push(put(x, groundAt(x, z) - 0.03, z, (f / 11) * 6.283 + rand() * 0.4, k, k * (0.8 + rand() * 0.45), k));
  }
  group.add(instanced(frond, fernMat, fronds, true));

  // Flagstones and rubble in the lane.
  const stone = stoneSurface(kit, 44);
  const slab = new THREE.DodecahedronGeometry(0.5, 2);
  const slabMat = new THREE.MeshStandardMaterial({ color: 0xa39e90, map: stone.map, normalMap: stone.normal, roughness: 0.9 });
  const slabs: THREE.Matrix4[] = [];
  for (let i = 0; i < 74; i += 1) {
    const x = -34 + i * 0.92 + rand() * 0.3;
    slabs.push(put(x, -0.04, 7.2 + Math.sin(x * 0.2) * 0.5 + (rand() - 0.5) * 1.3, rand() * 6, 1 + rand() * 0.6, 0.18, 0.8 + rand() * 0.5));
  }
  // Fallen stones where the wall has slumped, front and back.
  for (let i = 0; i < 30; i += 1) {
    const side = i % 3 === 0 ? -1 : 1;
    const k = 0.45 + rand() * 0.95;
    slabs.push(put(9.5 + (rand() - 0.5) * 6.4, k * 0.12, side > 0 ? 1.2 + rand() * 2.2 : -4 - rand() * 2.4, rand() * 6, k, k * 0.62, k * 0.8, rand() * 0.5));
  }
  group.add(instanced(slab, slabMat, slabs, true));

  // A puddle in the lane that holds the sky.
  const pool = new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2);
  const pp = pool.attributes.position;
  for (let i = 1; i < pp.count; i += 1) {
    const a = Math.atan2(pp.getZ(i), pp.getX(i));
    const r = 1 + Math.sin(a * 3 + 1) * 0.16 + Math.sin(a * 5) * 0.08;
    pp.setXYZ(i, pp.getX(i) * r * 2.6, 0, pp.getZ(i) * r * 1.1);
  }
  const puddleMat = new THREE.MeshStandardMaterial({ color: 0x2a3136, map: speckle(kit, 45), normalMap: soil.normal, normalScale: new THREE.Vector2(0.05, 0.05), roughness: 0.05, metalness: 0.85 });
  puddleMat.color.set(0xa9b6bb);
  for (const [x, z, k] of [[-7, 7.3, 1], [6.5, 6.6, 0.7], [17, 7.8, 1.2]]) {
    const puddle = new THREE.Mesh(pool, puddleMat);
    puddle.position.set(x, 0.065, z);
    puddle.scale.setScalar(k);
    puddle.receiveShadow = true;
    group.add(puddle);
  }

  // Piers that end the wall.
  const pier = new THREE.BoxGeometry(2.3, 7.6, 3.5, 6, 14, 6);
  const pn = pier.attributes.position;
  for (let i = 0; i < pn.count; i += 1) {
    const k = land.at(pn.getX(i) * 0.31 + pn.getY(i) * 0.07, pn.getZ(i) * 0.27 + pn.getY(i) * 0.13) - 0.5;
    pn.setXYZ(i, pn.getX(i) + k * 0.42, pn.getY(i) + 3.6, pn.getZ(i) + k * 0.42);
  }
  pier.computeVertexNormals();
  const pierStone = stoneSurface(kit, 46);
  pierStone.map.repeat.set(1.4, 3);
  pierStone.normal.repeat.set(1.4, 3);
  const pierMat = new THREE.MeshStandardMaterial({ color: 0x8f887a, map: pierStone.map, normalMap: pierStone.normal, roughness: 0.92 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0xa8a294, map: pierStone.map, normalMap: pierStone.normal, roughness: 0.9 });
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(pier, pierMat);
    post.position.set(side * (SPAN + 0.6), 0, side * 0.35 - 1.5);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.1, 0.7, 4, 2).rotateY(Math.PI / 4), capMat);
    cap.position.set(post.position.x, 7.75, post.position.z);
    for (const piece of [post, cap]) { piece.castShadow = true; piece.receiveShadow = true; group.add(piece); }
  }

  // The oak leans over the west end; a younger tree stands past the east.
  const old = oak(kit, u, 7, 15);
  old.position.set(-23, 0, 7.5);
  const young = oak(kit, u, 17, 11);
  young.position.set(25, 0, -8);
  const third = oak(kit, u, 23, 13);
  third.position.set(-9, groundAt(-9, -21), -21);
  group.add(old, young, third);

  // Hedges and copses, farther and farther off.
  const bushOf = (detail: number): THREE.BufferGeometry => {
    const g = new THREE.IcosahedronGeometry(1, detail);
    const bp = g.attributes.position;
    for (let i = 0; i < bp.count; i += 1) {
      const k = 0.78 + land.at(bp.getX(i) * 0.7 + 0.3 * bp.getZ(i), bp.getY(i) * 0.7 + 0.2) * 0.42;
      bp.setXYZ(i, bp.getX(i) * k, bp.getY(i) * k, bp.getZ(i) * k);
    }
    g.computeVertexNormals();
    // Mostly sky-facing light, so a hedge reads as leaf and not as rock.
    const bn = g.attributes.normal;
    for (let i = 0; i < bn.count; i += 1) {
      const len = Math.hypot(bn.getX(i), bn.getY(i) + 0.7, bn.getZ(i)) || 1;
      bn.setXYZ(i, bn.getX(i) / len, (bn.getY(i) + 0.7) / len, bn.getZ(i) / len);
    }
    return g;
  };
  const crown = groundSurface(kit, 47);
  crown.map.repeat.set(5, 4);
  crown.normal.repeat.set(5, 4);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xa8d468, map: crown.map, normalMap: crown.normal, normalScale: new THREE.Vector2(2, 2), roughness: 0.95 });
  const bushes: THREE.Matrix4[] = [];
  const hedge = (x0: number, z0: number, x1: number, z1: number, count: number, size: number) => {
    for (let i = 0; i < count; i += 1) {
      const k = (i + rand() * 0.6) / count;
      const x = lerp(x0, x1, k);
      const z = lerp(z0, z1, k);
      const w = size * (0.8 + rand() * 0.7);
      bushes.push(put(x, groundAt(x, z) + w * 0.35, z, rand() * 6, w, w * (0.75 + rand() * 0.6), w));
      // Smaller crowns break the line of the big ones.
      for (let k2 = 0; k2 < 3; k2 += 1) {
        const r = w * (0.35 + rand() * 0.3);
        bushes.push(put(x + (rand() - 0.5) * w * 2, groundAt(x, z) + w * (0.7 + rand() * 0.5), z + (rand() - 0.5) * w, rand() * 6, r, r, r));
      }
    }
  };
  hedge(-62, -46, -6, -52, 30, 2.4);
  hedge(4, -54, 70, -44, 34, 2.4);
  hedge(-90, -96, 100, -104, 44, 4.6);
  hedge(-60, 30, 60, 34, 34, 3.4);
  hedge(-52, 26, -50, -40, 18, 3);
  hedge(54, 26, 52, -40, 18, 3);
  // Every fourth is a big crown; the small ones between them can be plainer.
  group.add(instanced(bushOf(kit.quality === 'low' ? 1 : 2), bushMat, bushes.filter((one, i) => i % 4 === 0), false), instanced(bushOf(1), bushMat, bushes.filter((one, i) => i % 4 > 0), false));

  // Soft shade under what is too far off for the sun's own shadows.
  const shadeMat = new THREE.MeshBasicMaterial({ map: glow(kit), color: 0x0b1206, transparent: true, opacity: 0.62, depthWrite: false });
  const under: THREE.Matrix4[] = [];
  bushes.forEach((one, i) => { if (i % 4 === 0) { const x = one.elements[12]; const z = one.elements[14]; const w = 3.2 * Math.hypot(one.elements[0], one.elements[1], one.elements[2]); under.push(put(x, groundAt(x, z) + 0.12, z + 0.6, 0, w, 1, w)); } });
  for (const [x, z, w] of [[21, -61, 15], [-23, 7.5, 6], [25, -8, 5], [-9, -21, 6]]) under.push(put(x, groundAt(x, z) + 0.05, z, 0, w, 1, w));
  for (const [x, z, k] of spots) under.push(put(x, groundAt(x, z) + 0.035, z, 0, k * 2.6, 1, k * 2.2));
  const shades = instanced(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), shadeMat, under, false);
  shades.renderOrder = 1;
  group.add(shades);

  // Far hills.
  for (const [dist, high, tone, seed] of [[150, 26, 0x7d9468, 1], [205, 44, 0x8296a0, 2]]) {
    const hill = new THREE.PlaneGeometry(720, 1, 90, 4);
    const hp = hill.attributes.position;
    for (let i = 0; i < hp.count; i += 1) {
      const k = hp.getY(i) + 0.5;
      const x = hp.getX(i);
      const crest = high * (0.35 + 0.9 * land.at(x * 0.0021 + seed * 0.37, seed * 0.21));
      hp.setXYZ(i, x, k * crest - 6, -dist - k * 34);
    }
    hill.computeVertexNormals();
    const mesh = new THREE.Mesh(hill, new THREE.MeshStandardMaterial({ color: tone, map: crown.map, roughness: 1 }));
    group.add(mesh);
  }

  // The cottage on the rise.
  const home = new THREE.Group();
  const plaster = new THREE.MeshStandardMaterial({ color: 0xf2e8d2, map: stone.map, normalMap: stone.normal, roughness: 0.95 });
  const thatch = new THREE.MeshStandardMaterial({ color: 0x9c7c4c, map: crown.map, normalMap: crown.normal, roughness: 1 });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x2a2620, map: speckle(kit, 48), emissive: 0xffb45a, emissiveIntensity: 0, roughness: 0.3 });
  const house = new THREE.Mesh(new THREE.BoxGeometry(9, 4, 5.4).translate(0, 2, 0), plaster);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 4.1, 3.4, 4, 1).rotateY(Math.PI / 4).scale(1.75, 1, 1.08).translate(0, 5.6, 0), thatch);
  const stack = new THREE.Mesh(new THREE.BoxGeometry(1, 3, 1).translate(3, 6.4, 0), plaster);
  home.add(house, roof, stack);
  for (const x of [-2.6, 0.4, 2.8]) home.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1.2, 0.2).translate(x, 2.2, 2.75), lampMat));
  home.position.set(21, groundAt(21, -62) - 0.2, -62);
  home.rotation.y = -0.25;
  group.add(home);

  return {
    group,
    thin(share) { for (const s2 of sown) s2.mesh.count = Math.floor(s2.full * share); },
    update(dusk, wet) {
      lampMat.emissiveIntensity = dusk * 5;
      puddleMat.roughness = 0.05 + wet * 0.14;
      fernMat.roughness = 0.85 - wet * 0.45;
    },
  };
}
