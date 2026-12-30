// The three hollows in the wall, where a stone has fallen out. Moss can line
// them, and a lined hollow is a home: one for a bee, one for a wren, one for a toad.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { Flowers } from './flowers';
import { Bee, Toad, Wren, type GuestWorld } from './guests';
import { LEAF_NORMAL, tuftGeometry, type MossField } from './moss';
import { barkSurface, speckle } from './textures';
import { ease, lerp, makeRng } from './util';
import { HOLLOWS, type Place, type Wall } from './wall';

export type GuestKind = 'bee' | 'wren' | 'toad';
const KINDS: GuestKind[] = ['bee', 'wren', 'toad'];
/** Flowers that must be open round the bee's hollow before it comes. */
export const BEE_FLOWERS = 5;
const BEE_REACH = 3.4;

export interface Hollow {
  place: Place;
  kind: GuestKind;
  /** Where the guest sits, and where a sign goes. */
  seat: THREE.Vector3;
  sign: THREE.Vector3;
  /** 0 bare stone, 1 lined. */
  lined: number;
  /** The guest lives here. */
  taken: boolean;
  /** Seconds since it was lined. */
  waiting: number;
  nest: THREE.Group;
  shown: number;
}

/** What happens in the hollows, told to the rules of the day. */
export interface HollowEvents {
  arrived(hollow: Hollow): void;
  beeVisit(x: number, v: number, at: THREE.Vector3, bud: boolean): void;
  wrenSow(x: number, v: number, at: THREE.Vector3, normal: THREE.Vector3): void;
  wrenSing(x: number): void;
  toadCroak(x: number): void;
}

export class Hollows {
  readonly group = new THREE.Group();
  readonly list: Hollow[] = [];
  readonly bee: Bee;
  readonly wren: Wren;
  readonly toad: Toad;

  constructor(kit: Kit, wall: Wall, field: MossField, private readonly flowers: Flowers) {
    const normal = new THREE.Vector3();
    const leaf = new THREE.MeshStandardMaterial({ map: speckle(kit, 151), vertexColors: true, roughness: 0.8, side: THREE.DoubleSide, emissive: 0x2c4208, emissiveIntensity: 0.4 });
    leaf.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <color_fragment>', 'diffuseColor.rgb *= mix( vec3( 0.05, 0.09, 0.015 ), vec3( 0.5, 0.66, 0.14 ), vColor.r );')
        .replace('#include <normal_fragment_begin>', LEAF_NORMAL);
    };
    const bark = barkSurface(kit, 152);
    const straw = new THREE.MeshStandardMaterial({ color: 0xf4dca0, map: bark.map, normalMap: bark.normal, roughness: 0.9 });
    const tuft = tuftGeometry(7, 15);
    const rand = makeRng(515);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const n = new THREE.Vector3();
    const p = new THREE.Vector3();
    const size = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    HOLLOWS.forEach((place, i) => {
      const seat = new THREE.Vector3();
      wall.stoneAt(place.x, place.v, seat, normal);
      // The floor of the hollow: half its height down, and forward of its back wall.
      seat.y -= 0.34;
      seat.z += 0.6;
      const nest = new THREE.Group();
      nest.position.set(seat.x, seat.y - 0.14, seat.z - 0.05);
      // A woven rim of dry stems, and moss standing up all round it.
      const hoops: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 12; k += 1) {
        q.setFromEuler(new THREE.Euler(Math.PI / 2 + (rand() - 0.5) * 0.34, (rand() - 0.5) * 0.3, rand() * 6));
        m.compose(p.set(0, -0.09 + k * 0.016, 0), q, size.set(1.25, 0.85, 1));
        hoops.push(new THREE.TorusGeometry(0.42 + rand() * 0.13, 0.009 + rand() * 0.008, 5, 34).applyMatrix4(m));
      }
      const rim = new THREE.Mesh(mergeGeometries(hoops), straw);
      rim.castShadow = true;
      rim.receiveShadow = true;
      nest.add(rim);
      const count = 74;
      const tufts = new THREE.InstancedMesh(tuft, leaf, count);
      for (let k = 0; k < count; k += 1) {
        const a = (k / count) * Math.PI * 2 + rand() * 0.2;
        const tilt = rand();
        p.set(Math.cos(a) * (0.5 + tilt * 0.17) * 1.22, -0.12 + (1 - tilt) * 0.12, Math.sin(a) * (0.5 + tilt * 0.17) * 0.85);
        n.set(Math.cos(a) * (0.35 + tilt), 1, Math.sin(a) * (0.35 + tilt)).normalize();
        size.setScalar(0.75 + rand() * 0.5);
        tufts.setMatrixAt(k, m.compose(p, q.setFromUnitVectors(up, n), size));
      }
      tufts.castShadow = true;
      tufts.receiveShadow = true;
      nest.add(tufts);
      nest.visible = false;
      this.group.add(nest);
      const sign = new THREE.Vector3(seat.x, seat.y + 0.95, seat.z + 0.2);
      this.list.push({ place, kind: KINDS[i], seat, sign, lined: 0, taken: false, waiting: 0, nest, shown: 0 });
    });
    this.bee = new Bee(kit, this.list[0].place, this.list[0].seat, flowers);
    this.wren = new Wren(kit, this.list[1].place, this.list[1].seat, wall, field);
    this.toad = new Toad(kit, this.list[2].place, this.list[2].seat, wall);
    this.group.add(this.bee.group, this.wren.group, this.toad.group, this.toad.pool);
  }

  reset(): void {
    for (const h of this.list) { h.lined = 0; h.taken = false; h.waiting = 0; h.shown = 0; h.nest.visible = false; }
    this.bee.reset();
    this.wren.reset();
    this.toad.reset();
  }

  /** The bee's hollow lined and the bee on its rounds, for the view behind the title. */
  showcase(): void {
    this.reset();
    const first = this.list[0];
    first.lined = 1; first.taken = true; first.shown = 1;
    this.bee.settle();
  }

  get lined(): number { return this.list.filter((h) => h.lined >= 1).length; }
  get guests(): number { return this.list.filter((h) => h.taken).length; }
  /** The hollows that still want moss, for spores to look for. */
  get bare(): Place[] { return this.list.filter((h) => h.lined < 1).map((h) => h.place); }

  /** The hollow whose place is within reach, if there is one. */
  near(x: number, v: number, reach: number): Hollow | null {
    let best: Hollow | null = null;
    let far = reach;
    for (const h of this.list) { const away = Math.hypot(h.place.x - x, h.place.v - v); if (away < far) { far = away; best = h; } }
    return best;
  }

  /** Add to a hollow's lining. Returns true on the step that finishes it. */
  line(h: Hollow, amount: number): boolean {
    if (h.lined >= 1) return false;
    h.lined = Math.min(1, h.lined + amount);
    return h.lined >= 1;
  }

  /** How many flowers are open round the bee's hollow. */
  get beeFlowers(): number { const h = this.list[0].place; return this.flowers.openNear(h.x, h.v, BEE_REACH); }

  /** Buds that must still be set round it before there can be enough flowers for the bee. */
  get beeBuds(): number { const h = this.list[0]; return h.lined < 1 || h.taken ? 0 : Math.max(0, BEE_FLOWERS - this.flowers.allNear(h.place.x, h.place.v, BEE_REACH)); }

  /** What a guest that has not come yet is waiting for: true once it has it. */
  private ready(h: Hollow, w: GuestWorld): boolean {
    if (h.lined < 1 || h.waiting < 1.6) return false;
    if (h.kind === 'bee') return this.beeFlowers >= BEE_FLOWERS && w.rain < 0.25;
    if (h.kind === 'toad') return (w.rain > 0.2 && w.t > 0.5) || w.t > 0.8;
    return true;
  }

  update(dt: number, w: GuestWorld, on: HollowEvents): void {
    for (const h of this.list) {
      if (h.lined >= 1) h.waiting += dt;
      if (!h.taken && this.ready(h, w)) {
        h.taken = true;
        if (h.kind === 'bee') this.bee.arrive(); else if (h.kind === 'wren') this.wren.arrive(); else this.toad.arrive();
        on.arrived(h);
      }
      h.shown = lerp(h.shown, h.lined, ease(4, dt));
      h.nest.visible = h.shown > 0.02;
      h.nest.scale.set(0.6 + 0.4 * h.shown, Math.max(0.01, h.shown), 0.6 + 0.4 * h.shown);
    }
    this.bee.update(dt, w, (x, v, at, bud) => on.beeVisit(x, v, at, bud));
    this.wren.update(dt, w, (x, v, at, n) => on.wrenSow(x, v, at, n), () => on.wrenSing(this.list[1].place.x));
    this.toad.update(dt, w, () => on.toadCroak(this.list[2].place.x));
  }
}
