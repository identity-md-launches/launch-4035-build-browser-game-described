// The moss: a field of how much grows where, the wall's own shader that turns
// green under it, and thousands of small tufts that stand up as it thickens.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { grain, speckle, stoneSurface } from './textures';
import { clamp, makeRng, smooth } from './util';
import { farthest, REACH, SPAN, V_SPAN, type Wall } from './wall';

const FW = 416;
const FH = 96;
const CELL_X = (SPAN * 2) / FW;
const CELL_V = V_SPAN / FH;

/** Values the wall and tuft shaders share. */
export interface MossUniforms {
  uMoss: { value: THREE.DataTexture };
  uGrain: { value: THREE.CanvasTexture };
  uTime: { value: number };
  /** 0 dry, 1 raining hard. */
  uWet: { value: number };
  /** Rings of light that run out through the green: x, v, how far out, how strong. */
  uRings: { value: THREE.Vector4[] };
}

const RINGS = 4;
/** Reads the rings at a place on the wall, given as the field's own 0 to 1. */
const RING_AT = `
uniform vec4 uRings[ ${RINGS} ];
float ringAt( vec2 at ) {
  vec2 here = at * vec2( ${(SPAN * 2).toFixed(1)}, ${V_SPAN.toFixed(1)} ) - vec2( ${SPAN.toFixed(1)}, 0.0 );
  float sum = 0.0;
  for ( int i = 0; i < ${RINGS}; i ++ ) { float d = distance( here, uRings[ i ].xy ) - uRings[ i ].z; sum += exp( -d * d * 11.0 ) * uRings[ i ].w; }
  return min( sum, 1.4 );
}
`;

/** The moss answers what is done to it: a bright ring runs outward through the leaves. */
export class Ripples {
  private readonly each: Array<{ reach: number; pace: number; power: number; far: number }> = [];
  private next = 0;

  constructor(private readonly u: MossUniforms) {
    for (let i = 0; i < RINGS; i += 1) this.each.push({ reach: 1, pace: 1, power: 0, far: 0 });
  }

  start(x: number, v: number, reach: number, power: number): void {
    const i = this.next;
    this.next = (i + 1) % RINGS;
    const ring = this.each[i];
    ring.reach = reach; ring.pace = 1.6 + reach * 0.9; ring.power = power; ring.far = 0.15;
    this.u.uRings.value[i].set(x, v, ring.far, power);
  }

  clear(): void { this.each.forEach((ring, i) => { ring.power = 0; this.u.uRings.value[i].w = 0; }); }

  /** calm: the rings are there, but faint. */
  update(dt: number, calm: boolean): void {
    this.each.forEach((ring, i) => {
      if (ring.power <= 0) return;
      ring.far += ring.pace * dt;
      const left = 1 - ring.far / ring.reach;
      if (left <= 0) ring.power = 0;
      const at = this.u.uRings.value[i];
      at.z = ring.far;
      at.w = Math.max(0, left) * ring.power * (calm ? 0.35 : 1);
    });
  }
}

interface Wave { x: number; v: number; reach: number; at: number; pace: number }

export class MossField {
  /** Cover, lushness, wet stone, and how new the growth is: 0 to 1 each. */
  private readonly cover = new Float32Array(FW * FH);
  private readonly lush = new Float32Array(FW * FH);
  private readonly fresh = new Float32Array(FW * FH);
  private readonly stain = new Float32Array(FW * FH);
  private readonly rough = new Float32Array(FW * FH);
  private readonly room = new Uint8Array(FW * FH);
  private readonly pixels = new Uint8Array(FW * FH * 4);
  private readonly waves: Wave[] = [];
  private cells = 1;
  private covered = 0;
  private slow = 0;
  private upload = 0;
  private dirty = true;
  readonly texture: THREE.DataTexture;

  constructor() {
    const rand = makeRng(77);
    let cells = 0;
    for (let j = 0; j < FH; j += 1) {
      for (let i = 0; i < FW; i += 1) {
        const x = (i + 0.5) * CELL_X - SPAN;
        const v = (j + 0.5) * CELL_V;
        const inside = Math.abs(x) < REACH + 0.6 && v < farthest(x) + 0.15;
        this.room[j * FW + i] = inside ? 1 : 0;
        this.rough[j * FW + i] = 0.55 + rand() * 0.9;
        if (inside) cells += 1;
      }
    }
    this.cells = cells;
    this.texture = new THREE.DataTexture(this.pixels, FW, FH, THREE.RGBAFormat);
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.needsUpdate = true;
  }

  clear(): void {
    this.cover.fill(0);
    this.lush.fill(0);
    this.fresh.fill(0);
    this.waves.length = 0;
    this.covered = 0;
    this.dirty = true;
  }

  /** A dark run of water down the stone below a drip. Part of the wall, so it stays between runs. */
  wetStreak(x: number, from: number): void {
    for (let j = 0; j < FH; j += 1) {
      const v = (j + 0.5) * CELL_V;
      if (v > from) break;
      const wander = Math.sin(v * 2.3 + x) * 0.12 + Math.sin(v * 5.1 + x * 3) * 0.05;
      const wide = 0.2 + (from - v) * 0.07;
      for (let i = 0; i < FW; i += 1) {
        const d = Math.abs((i + 0.5) * CELL_X - SPAN - x - wander) / wide;
        if (d < 1.4) this.stain[j * FW + i] = Math.max(this.stain[j * FW + i], smooth(1.4, 0.5, d) * smooth(from + 0.05, from - 0.4, v));
      }
    }
    this.dirty = true;
  }

  private at(grid: Float32Array, x: number, v: number): number {
    const i = Math.floor((x + SPAN) / CELL_X);
    const j = Math.floor(v / CELL_V);
    return i < 0 || j < 0 || i >= FW || j >= FH ? 0 : grid[j * FW + i];
  }

  coverAt(x: number, v: number): number { return this.at(this.cover, x, v); }
  lushAt(x: number, v: number): number { return this.at(this.lush, x, v); }
  /** How much of the wall that can be lived on is green, 0 to 1. */
  get share(): number { return this.covered / this.cells; }

  /** Grow around a point. amount and thick are how much cover and lushness to add at the middle. */
  grow(x: number, v: number, radius: number, amount: number, thick: number): void {
    const i0 = clamp(Math.floor((x - radius + SPAN) / CELL_X), 0, FW - 1);
    const i1 = clamp(Math.ceil((x + radius + SPAN) / CELL_X), 0, FW - 1);
    const j0 = clamp(Math.floor((v - radius) / CELL_V), 0, FH - 1);
    const j1 = clamp(Math.ceil((v + radius) / CELL_V), 0, FH - 1);
    for (let j = j0; j <= j1; j += 1) {
      for (let i = i0; i <= i1; i += 1) {
        const o = j * FW + i;
        if (this.room[o] === 0) continue;
        const d = Math.hypot((i + 0.5) * CELL_X - SPAN - x, (j + 0.5) * CELL_V - v) / radius;
        if (d >= 1) continue;
        const k = (1 - d * d) * this.rough[o];
        const before = this.cover[o];
        const after = Math.min(1, before + amount * k);
        if (before < 0.4 && after >= 0.4) { this.covered += 1; this.fresh[o] = 1; }
        this.cover[o] = after;
        this.lush[o] = Math.min(1, this.lush[o] + thick * k);
      }
    }
    this.dirty = true;
  }

  /** A ring of growth that runs out from a point. */
  wave(x: number, v: number, reach: number, pace: number): void {
    this.waves.push({ x, v, reach, at: 0.3, pace });
  }

  /** wet is 0 to 1: in the rain the edges creep outward on their own. */
  update(dt: number, wet: number): void {
    for (let w = this.waves.length - 1; w >= 0; w -= 1) {
      const wave = this.waves[w];
      wave.at += wave.pace * dt;
      this.grow(wave.x, wave.v, Math.min(wave.at, wave.reach), dt * 2.6, dt * 1.1);
      if (wave.at > wave.reach + wave.pace * 0.7) this.waves.splice(w, 1);
    }
    this.slow += dt;
    if (this.slow > 0.25) {
      const step = this.slow;
      this.slow = 0;
      const { cover, fresh, lush, room, rough } = this;
      for (let j = 1; j < FH - 1; j += 1) {
        for (let i = 1; i < FW - 1; i += 1) {
          const o = j * FW + i;
          if (room[o] === 0) continue;
          if (fresh[o] > 0) { fresh[o] = Math.max(0, fresh[o] - step * 0.16); this.dirty = true; }
          if (cover[o] >= 1) { if (wet > 0) lush[o] = Math.min(1, lush[o] + step * 0.012 * wet); continue; }
          const near = Math.max(cover[o - 1], cover[o + 1], cover[o - FW], cover[o + FW], cover[o]);
          if (near < 0.55) continue;
          const before = cover[o];
          cover[o] = Math.min(1, before + step * (0.004 + 0.075 * wet) * rough[o] * near);
          if (before < 0.4 && cover[o] >= 0.4) { this.covered += 1; fresh[o] = 1; }
          this.dirty = true;
        }
      }
    }
    this.upload += dt;
    if (this.dirty && this.upload > 0.045) this.send();
  }

  /** Hand the field to the shaders. */
  send(): void {
    this.upload = 0;
    this.dirty = false;
    const { pixels, cover, lush, stain, fresh } = this;
    for (let o = 0; o < cover.length; o += 1) {
      pixels[o * 4] = cover[o] * 255;
      pixels[o * 4 + 1] = lush[o] * 255;
      pixels[o * 4 + 2] = stain[o] * 255;
      pixels[o * 4 + 3] = fresh[o] * 255;
    }
    this.texture.needsUpdate = true;
  }
}

/** Mosses of more than one kind: broad drifts that lean to gold, or to blue. */
const PATCH = `
vec3 patchTone( vec2 at ) {
  float a = sin( at.x * 61.0 + 2.0 * sin( at.y * 9.0 ) ) * sin( at.y * 15.0 + at.x * 23.0 );
  return mix( vec3( 1.0 ), a > 0.0 ? vec3( 1.32, 1.08, 0.72 ) : vec3( 0.68, 0.94, 1.18 ), min( 1.0, abs( a ) * 1.25 ) );
}
`;

/** Leaves have no wrong side: light them as if they faced the way the moss does. */
export const LEAF_NORMAL = 'float faceDirection = 1.0;\nvec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;';

export function wallMaterial(kit: Kit, u: MossUniforms): THREE.MeshStandardMaterial {
  const stone = stoneSurface(kit, 11);
  const material = new THREE.MeshStandardMaterial({ map: stone.map, normalMap: stone.normal, normalScale: new THREE.Vector2(0.75, 0.75), vertexColors: true, roughness: 0.93, metalness: 0 });
  stone.map.anisotropy = 4;
  stone.normal.anisotropy = 4;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMoss = u.uMoss;
    shader.uniforms.uGrain = u.uGrain;
    shader.uniforms.uWet = u.uWet;
    shader.uniforms.uRings = u.uRings;
    shader.vertexShader = `attribute vec2 aField;\nvarying vec2 vField;\nvarying float vUp;\nvarying vec3 vAt;\nvarying vec3 vFace;\nuniform sampler2D uMoss;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vField = aField;
      vUp = objectNormal.y;
      vAt = position;
      vFace = objectNormal;
      vec4 seat = texture2D( uMoss, aField );
      transformed += objectNormal * smoothstep( 0.25, 0.9, seat.r ) * ( 0.03 + 0.14 * seat.g );`,
    );
    shader.fragmentShader = `uniform mat3 normalMatrix;\nvarying vec2 vField;\nvarying float vUp;\nvarying vec3 vAt;\nvarying vec3 vFace;\nuniform sampler2D uMoss;\nuniform sampler2D uGrain;\nuniform float uWet;\nfloat mossK;\nfloat wetK;\n${RING_AT}${PATCH}${shader.fragmentShader}`
      // The stone is painted from three sides, so that it never smears down the flank of a deep joint.
      .replace('#include <map_fragment>', `
      vec3 face = normalize( vFace );
      vec3 side = pow( abs( face ), vec3( 4.0 ) );
      side /= side.x + side.y + side.z;
      vec3 tp = vAt / 2.3;
      diffuseColor *= texture2D( map, tp.zy ) * side.x + texture2D( map, tp.xz ) * side.y + texture2D( map, tp.xy ) * side.z;`)
      .replace('#include <normal_fragment_maps>', `
      vec3 sx = texture2D( normalMap, tp.zy ).xyz * 2.0 - 1.0;
      vec3 sy = texture2D( normalMap, tp.xz ).xyz * 2.0 - 1.0;
      vec3 sz = texture2D( normalMap, tp.xy ).xyz * 2.0 - 1.0;
      vec3 bend = vec3( 0.0, sx.y, sx.x ) * side.x + vec3( sy.x, 0.0, sy.y ) * side.y + vec3( sz.xy, 0.0 ) * side.z;
      vec3 fuzz = vec3( fine.r - 0.5, fine.g - 0.5, 0.0 ) * 1.5;
      normal = normalize( normalMatrix * ( face + mix( bend * normalScale.x * ( 1.0 - wetK * 0.4 ), fuzz, mossK ) ) );`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec4 field = texture2D( uMoss, vField );
      vec2 gr = texture2D( uGrain, vField * vec2( 18.0, 4.15 ) ).rg;
      vec2 fine = texture2D( uGrain, vField * vec2( 104.0, 24.0 ) ).rg;
      mossK = smoothstep( 0.34, 0.58, field.r * ( 0.5 + gr.r * 0.55 + gr.g * 0.45 ) );
      wetK = max( field.b, uWet * ( 0.35 + 0.65 * smoothstep( -0.1, 0.5, vUp + ( gr.r - 0.5 ) * 0.5 ) ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.42, 0.44, 0.43 ), wetK );
      vec3 thin = mix( vec3( 0.075, 0.105, 0.022 ), vec3( 0.19, 0.25, 0.05 ), gr.g );
      vec3 deep = mix( vec3( 0.022, 0.05, 0.012 ), vec3( 0.10, 0.18, 0.035 ), gr.g );
      vec3 green = mix( thin, deep, smoothstep( 0.1, 0.6, field.g ) ) * ( 0.45 + fine.g * 1.1 ) * patchTone( vField ) + vec3( 0.09, 0.17, 0.02 ) * field.a * ( 0.4 + fine.r );
      float ring = ringAt( vField );
      diffuseColor.rgb = mix( diffuseColor.rgb * ( 1.0 + ring * 0.7 ), green + vec3( 0.14, 0.2, 0.03 ) * ring, mossK );`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( mix( roughnessFactor, 0.3, wetK * 0.85 ), 0.95, mossK );');
  };
  return material;
}

/** One tuft: narrow pointed leaves fanned around a point, dark at the foot and bright at the tip. */
export function tuftGeometry(leaves: number, seed: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < leaves; i += 1) {
    const turn = (i / leaves) * Math.PI * 2 + rand() * 0.7;
    // The first few stand up in the middle and the rest lean out round them.
    const lean = i < leaves * 0.36 ? 0.08 + rand() * 0.3 : 0.45 + rand() * 0.6;
    const long = 0.115 + rand() * 0.085;
    const wide = 0.0085 + rand() * 0.004;
    const rows = [0, 0.42, 1];
    const position: number[] = [];
    const normal: number[] = [];
    const colour: number[] = [];
    const uv: number[] = [];
    for (const k of rows) {
      const out = Math.sin(lean * (0.5 + k * 0.6)) * long * k;
      const up = Math.cos(lean * (0.5 + k * 0.6)) * long * k;
      const half = k > 0 && k < 1 ? wide : 0;
      for (const side of half > 0 ? [-1, 1] : [0]) {
        position.push(Math.cos(turn) * out - Math.sin(turn) * half * side, up, Math.sin(turn) * out + Math.cos(turn) * half * side);
        normal.push(Math.cos(turn) * 0.45, 1, Math.sin(turn) * 0.45);
        colour.push(k, k, k);
        uv.push(side * 0.5 + 0.5, k);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex([0, 2, 1, 1, 2, 3]);
    parts.push(g);
  }
  return mergeGeometries(parts);
}

/** Tufts over the whole wall. Each is folded away to nothing until the moss reaches it. */
export function buildTufts(kit: Kit, wall: Wall, u: MossUniforms): { group: THREE.Group; thin(share: number): void } {
  const group = new THREE.Group();
  const made: Array<{ mesh: THREE.InstancedMesh; full: number }> = [];
  const gap = 0.158;
  const leaf = tuftGeometry(14, 5);
  const material = new THREE.MeshStandardMaterial({ map: speckle(kit, 21), vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMoss = u.uMoss;
    shader.uniforms.uTime = u.uTime;
    shader.uniforms.uWet = u.uWet;
    shader.uniforms.uRings = u.uRings;
    shader.vertexShader = `attribute vec3 aSeat;\nvarying vec3 vKind;\nvarying vec3 vTone;\nvarying float vTip;\nuniform sampler2D uMoss;\nuniform float uTime;\nuniform float uWet;\n${RING_AT}${PATCH}${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vec4 seat = texture2D( uMoss, aSeat.xy );
      float ring = ringAt( aSeat.xy );
      float up = smoothstep( 0.36, 0.95, seat.r );
      vKind = vec3( seat.g, seat.a + ring * 0.9, aSeat.z );
      vTip = color.r;
      vTone = patchTone( aSeat.xy );
      transformed *= up * ( 0.62 + 0.6 * seat.g + 0.45 * aSeat.z ) * ( 1.0 + ring * 0.35 );
      float sway = sin( uTime * 1.4 + aSeat.x * 190.0 + aSeat.y * 40.0 ) * 0.09 + uWet * sin( uTime * 13.0 + aSeat.z * 60.0 ) * 0.06;
      transformed.x += transformed.y * sway;
      transformed.y += smoothstep( 0.25, 0.9, seat.r ) * ( 0.02 + 0.14 * seat.g ) - 0.012;
      if ( up < 0.01 ) transformed = vec3( 0.0, -0.2, 0.0 );`,
    );
    shader.fragmentShader = `varying vec3 vKind;\nvarying vec3 vTone;\nvarying float vTip;\nuniform float uWet;\n${shader.fragmentShader}`
      .replace('#include <color_fragment>', `
      vec3 dry = mix( vec3( 0.045, 0.06, 0.014 ), vec3( 0.34, 0.40, 0.085 ), vTip );
      vec3 rich = mix( vec3( 0.01, 0.026, 0.006 ), mix( vec3( 0.125, 0.25, 0.04 ), vec3( 0.29, 0.40, 0.065 ), vKind.z ), vTip * vTip * 0.55 + vTip * 0.45 );
      diffuseColor.rgb *= mix( dry, rich, smoothstep( 0.05, 0.55, vKind.x ) ) * vTone + vec3( 0.20, 0.30, 0.03 ) * vKind.y * vTip;
      diffuseColor.rgb *= 1.0 - 0.2 * uWet;`)
      .replace('#include <normal_fragment_begin>', LEAF_NORMAL)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( roughnessFactor, 0.42, uWet );');
  };
  const rand = makeRng(303);
  const pieces = 10;
  const point = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const turn = new THREE.Quaternion();
  const tilt = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);
  const matrix = new THREE.Matrix4();
  const width = (REACH + 0.6) * 2;
  for (let piece = 0; piece < pieces; piece += 1) {
    const x0 = -width / 2 + (piece * width) / pieces;
    const each: Array<{ matrix: THREE.Matrix4; seat: [number, number, number] }> = [];
    for (let gx = 0; gx < width / pieces; gx += gap) {
      for (let v = 0.1; v < V_SPAN; v += gap) {
        const x = x0 + gx + rand() * gap;
        const at = v + rand() * gap;
        const size = rand();
        const spin = rand() * 6.28;
        if (at > farthest(x) + 0.15) continue;
        wall.stoneAt(x, at, point, normal);
        // Tufts stand partly toward the sky, as moss does.
        normal.y += 0.35;
        normal.normalize();
        tilt.setFromUnitVectors(up, normal).multiply(turn.setFromAxisAngle(up, spin));
        each.push({ matrix: matrix.compose(point, tilt, one).clone(), seat: [(x + SPAN) / (SPAN * 2), at / V_SPAN, size] });
      }
    }
    // In a shuffled order, so that drawing only the first of them thins the moss evenly.
    for (let i = each.length - 1; i > 0; i -= 1) { const j = Math.floor(rand() * (i + 1)); const swap = each[i]; each[i] = each[j]; each[j] = swap; }
    const geometry = leaf.clone();
    const seats = new THREE.InstancedBufferAttribute(new Float32Array(each.length * 3), 3);
    geometry.setAttribute('aSeat', seats);
    const mesh = new THREE.InstancedMesh(geometry, material, each.length);
    each.forEach((tuft, i) => { mesh.setMatrixAt(i, tuft.matrix); seats.setXYZ(i, tuft.seat[0], tuft.seat[1], tuft.seat[2]); });
    made.push({ mesh, full: each.length });
    mesh.computeBoundingSphere();
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return { group, thin(share) { for (const m of made) m.mesh.count = Math.floor(m.full * share); } };
}

export function mossUniforms(kit: Kit, field: MossField): MossUniforms {
  return { uMoss: { value: field.texture }, uGrain: { value: grain(kit, 51) }, uTime: { value: 0 }, uWet: { value: 0 }, uRings: { value: Array.from({ length: RINGS }, () => new THREE.Vector4()) } };
}
