// Moss. You are a patch of moss on an old stone wall, for one day.
//
// Creep over the stone and green follows you. Drink at the drips, raise spores
// and send them to bare stone, set buds that open when it rains, line the three
// hollows so that a bee, a wren and a toad come to live there and help, and give
// a snail somewhere to be when the weather is too much for it. At dusk the day
// ends. Nothing here can be lost.
//
// This file is the rules of the day. The wall is in wall.ts, the green in
// moss.ts, the player in heart.ts, what the player is told in guide.ts, and the
// rest in the file it is named for.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunSnapshot } from '../platform/kit/types';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { Aims, Guide, keysFor, Voice, type Keys } from './guide';
import { Heart } from './heart';
import { BEE_FLOWERS, Hollows, type Hollow, type HollowEvents } from './hollows';
import { clockAt, Hours, MOMENTS } from './hours';
import { buildFinds, Butterflies, Fireflies } from './life';
import { buildTufts, MossField, mossUniforms, Ripples, wallMaterial } from './moss';
import { clearOverlay, drawOverlay, type Sign } from './overlay';
import { Sky, Surroundings } from './sky';
import { Snail, SNAIL_START } from './snail';
import { createSound } from './sound';
import { POUCH, Spores } from './spores';
import { clamp, DENSITY, ease, lerp, makeRng, smooth } from './util';
import { blocked, farthest, REACH, START, topness, Wall } from './wall';
import { Dew, DRIPS, Drips, Rain, Sparks } from './water';

/** Seconds from dawn to dusk: six minutes, whatever the player does. */
const DAY = 360;
const BARE_SPEED = 0.6;
const MOSS_SPEED = 1.4;
const DRIP_REACH = 1.05;
const BUD_COST = 0.1;
const STALK_COST = 0.13;
/** How close the heart must be to a hollow to line it. */
const HOLLOW_REACH = 1.6;

interface Shower { from: number; to: number; hard: number }
interface Need { from: number; to: number; ask: string; thanks: string }

const NEEDS: Need[] = [
  { from: 0.39, to: 0.55, ask: 'The noon sun is too warm for the snail. Tend beside it to grow some shade.', thanks: 'Cool and green. The snail stretches out.' },
  { from: 0.6, to: 0.74, ask: 'Here comes the heavy rain. Tend beside the snail to shelter it.', thanks: 'Rain drums on the fronds. The snail is dry.' },
  { from: 0.86, to: 1.01, ask: 'The snail is sleepy. Tend beside it to make it a bed for the night.', thanks: 'The snail draws in its horns and sleeps.' },
];

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 700);
  kit.renderer.toneMappingExposure = 1.08;

  const wall = new Wall(19);
  const field = new MossField();
  for (const d of DRIPS) field.wetStreak(d.x, d.v + 1.1);
  const shared = mossUniforms(kit, field);
  const ripples = new Ripples(shared);
  const tufts = buildTufts(kit, wall, shared);
  scene.add(wall.build(kit, wallMaterial(kit, shared)), tufts.group);
  const garden = buildGarden(kit, shared);
  scene.add(garden.group);
  const sky = new Sky(kit, scene);
  const around = new Surroundings(kit, scene, sky);
  const sparks = new Sparks(kit, kit.quality === 'low' ? 160 : 420);
  const drips = new Drips(kit, wall, sparks);
  const dew = new Dew(kit);
  const rainfall = new Rain(kit);
  const heart = new Heart(kit, wall);
  const flowers = new Flowers(kit, wall, field, shared);
  const snail = new Snail(kit, wall, field);
  const finds = buildFinds(kit, wall);
  const butterflies = new Butterflies(kit, flowers);
  const fireflies = new Fireflies(kit, flowers);
  const spores = new Spores(kit, wall, field, sparks);
  const hollows = new Hollows(kit, wall, field, flowers);
  const hours = new Hours(kit, wall);
  scene.add(sparks.points, drips.group, dew.mesh, rainfall.lines, heart.group, flowers.group, snail.group, finds.group, butterflies.group, fireflies.points, spores.group, hollows.group, hours.group);
  const sound = createSound(kit);
  const aims = new Aims();
  const guide = new Guide();
  const voice = new Voice(kit);

  const LIME = new THREE.Color(0.5, 0.65, 0.2);
  const GOLD = new THREE.Color(0.8, 0.6, 0.25);
  const PINK = new THREE.Color(0.7, 0.45, 0.55);
  const BLUE = new THREE.Color(0.4, 0.6, 0.8);

  // ---- the day --------------------------------------------------------------
  let time = 0;
  let clock = 0;
  let running = false;
  let over = false;
  let showing = false;
  let runs = 0;
  let rand = makeRng(1);
  let showers: Shower[] = [];
  let x = START.x;
  let v = START.v;
  let vx = 0;
  let vv = 0;
  let water = 0.5;
  let tending = 0;
  let shelterFill = 0;
  let rain = 0;
  let cloud = 0;
  let bow = 0;
  let dewTaken = 0;
  let shelters = 0;
  let found = 0;
  let travelled = 0;
  let need = -1;
  let needMet = false;
  let laterDew = 0;
  let selfBloom = 0;
  let emptyFor = 9;
  let toldBloom = false;
  let score = 0;
  let keys: Keys = keysFor('keyboard');
  let headX = 1;
  let headV = 0;
  let raiseFill = 0;
  let raised = 0;
  let budded = 0;
  let lining: Hollow | null = null;
  let seekIn = 0;
  let moment = 0;
  let toadFor = 0;
  let toldSpore = false;
  /** 0 to 1 at the very end of the day, as the view draws back from the wall. */
  let farewell = 0;
  const signs: Sign[] = [];
  const over3 = new THREE.Vector3();
  const spare = new THREE.Vector3();

  // ---- the camera -----------------------------------------------------------
  const focus = new THREE.Vector3();
  const eye = new THREE.Vector3();
  let yaw = 0;
  let pitch = 0;
  let lead = 0;
  let still = 0;
  let distance = 7.4;
  /** How far the view is slid along the wall, so a menu panel does not cover the heart. */
  let aside = 0;

  const rainAt = (t: number): number => {
    let r = 0;
    for (const s of showers) r = Math.max(r, s.hard * smooth(s.from, s.from + 0.018, t) * smooth(s.to, s.to - 0.022, t));
    return r;
  };
  const cloudAt = (t: number): number => {
    let c = 0;
    for (const s of showers) c = Math.max(c, s.hard * smooth(s.from - 0.045, s.from + 0.005, t) * smooth(s.to + 0.03, s.to - 0.012, t));
    return c;
  };
  const panOf = (px: number): number => clamp((px - x) / 9, -0.9, 0.9);

  const clearDay = (seed: number): void => {
    rand = makeRng(seed);
    const slip = (): number => (rand() - 0.5) * 0.03;
    const a = 0.22 + slip();
    const b = 0.6 + slip() * 0.6;
    const c = 0.8 + slip() * 0.4;
    showers = [{ from: a, to: a + 0.14, hard: 0.7 }, { from: b, to: b + 0.13, hard: 1 }, { from: c, to: c + 0.05, hard: 0.42 }];
    field.clear();
    flowers.clear(seed + 3);
    spores.clear();
    hollows.reset();
    hours.reset();
    ripples.clear();
    aims.reset();
    guide.reset();
    voice.clear();
    drips.reset();
    dew.clear();
    for (const f of finds.list) { f.found = false; f.shine = 0; }
    vx = 0; vv = 0; water = 0.5; tending = 0; shelterFill = 0; rain = 0; cloud = 0; bow = 0;
    dewTaken = 0; shelters = 0; found = 0; travelled = 0; need = -1; needMet = false; laterDew = 0; selfBloom = 0;
    emptyFor = 9; toldBloom = false; score = 0; time = 0;
    headX = 1; headV = 0; raiseFill = 0; raised = 0; budded = 0; lining = null; seekIn = 0; moment = 0; toadFor = 0; toldSpore = false; farewell = 0;
    yaw = 0; pitch = 0; lead = 0; still = 0;
  };

  const settle = (): void => {
    heart.place(x, v);
    focus.copy(heart.at);
    aimCamera(1, true);
  };

  /** A finished-looking afternoon, for the view behind the title. */
  const showcase = (): void => {
    clearDay(5);
    time = DAY * 0.5;
    showers = [];
    x = -5.6; v = 5.3; water = 1;
    for (const [px, pv, r] of [[-5.6, 5.2, 2.1], [-8.3, 4.6, 1.8], [-3.2, 6.1, 1.7], [-6.9, 2.6, 1.5], [-10.8, 5.4, 1.6], [-1.8, 2.0, 1.7], [0.4, 5.8, 1.5], [-13.2, 3.2, 1.9], [2.6, 4.4, 1.7], [-4.4, 7.4, 1.6], [-9.6, 7.0, 1.4]]) {
      field.grow(px, pv, r, 1.7, 0.9);
      flowers.bud(px, pv, r * 0.85, 11);
    }
    field.send();
    for (let i = 0; i < 120; i += 1) flowers.update(0.05, true, () => {});
    hollows.showcase();
    snail.reset(-7.5, 4.9);
    snail.met = true;
    dew.settle(wall, rand);
    showing = true;
    settle();
  };

  /** The world is built once, so a change of quality is taken up at the start of a day. */
  const suit = (): void => {
    tufts.thin(DENSITY[kit.quality]);
    garden.thin(DENSITY[kit.quality]);
    sky.sun.castShadow = kit.quality !== 'low';
  };

  const start = (): void => {
    runs += 1;
    suit();
    clearDay(runs * 97 + 13);
    x = START.x; v = START.v;
    snail.reset(SNAIL_START.x, SNAIL_START.v);
    field.grow(x, v, 1.35, 1.6, 0.75);
    field.send();
    dew.settle(wall, rand);
    lead = -0.42;
    aside = 0;
    running = true;
    over = false;
    showing = false;
    settle();
    sound.play('start');
    voice.say('Dawn. Creep over the stone and moss will follow you.', 6);
  };

  // ---- one step of play -----------------------------------------------------
  const move = (dt: number, input: InputState): void => {
    // The ground just ahead sets the pace: the heart is always on moss of its own making.
    const pace = Math.hypot(input.move.x, input.move.y);
    const ahead = pace > 0.05 ? (0.62 + water * 0.42) / pace : 0;
    const green = field.coverAt(clamp(x + input.move.x * ahead, -REACH, REACH), clamp(v + input.move.y * ahead, 0.55, farthest(x) - 0.3));
    const top = lerp(BARE_SPEED, MOSS_SPEED, green) * lerp(0.72, 1, clamp(water * 4, 0, 1)) * (1 - tending * 0.65);
    vx = lerp(vx, input.move.x * top, ease(6.5, dt));
    vv = lerp(vv, input.move.y * top, ease(6.5, dt));
    const wasX = x;
    const wasV = v;
    x = clamp(x + vx * dt, -REACH, REACH);
    v = clamp(v + vv * dt, 0.55, farthest(x) - 0.3);
    if (x === wasX) vx = 0;
    if (v === wasV) vv = 0;
    const gone = Math.hypot(x - wasX, v - wasV);
    travelled += gone;
    if (gone > 0.006) { headX = lerp(headX, (x - wasX) / gone, ease(5, dt)); headV = lerp(headV, (v - wasV) / gone, ease(5, dt)); }
    if (green < 0.6) water = Math.max(0, water - gone * 0.03);
    const reach = 0.5 + water * 0.42;
    field.grow(x, v, reach, dt * (gone > 0 ? 3.4 : 1.2), dt * (0.12 + water * 0.55));
    if (gone > 0.004 && Math.random() < dt * 9) {
      sparks.add(heart.at.x + (Math.random() - 0.5) * 0.7, heart.at.y + (Math.random() - 0.5) * 0.4, heart.at.z + 0.2, (Math.random() - 0.5) * 0.4, 0.25 + Math.random() * 0.3, 0.25, 1.1, 0.05, 0.05, LIME.r * 0.6, LIME.g * 0.6, LIME.b * 0.6);
    }
  };

  const drink = (dt: number): void => {
    drips.list.forEach((d) => {
      const away = Math.hypot(d.place.x - x, d.place.v - v);
      if (away > DRIP_REACH) return;
      if (!d.reached) {
        d.reached = true;
        drips.reached += 1;
        water = 1;
        field.wave(d.place.x, d.place.v, 2.5, 1.5);
        sparks.burst(d.at, d.normal, 34, 1.9, 0.075, 2.4, BLUE);
        sound.play('reach', 1, panOf(d.place.x));
        const left = drips.list.length - drips.reached;
        ripples.start(d.place.x, d.place.v, 4.2, 1.2);
        heart.kick(1, 0x9fdcff);
        voice.say(left === 0 ? 'Every drip on the wall feeds you now.' : 'You drink. Moss runs out from the drip.', 4);
      }
      water = Math.min(1, water + dt * 0.4);
    });
    const bead = dew.take(x, v, 0.62);
    if (bead) {
      dewTaken += 1;
      water = Math.min(1, water + 0.075);
      ripples.start(x, v, 1.5, 0.55);
      heart.kick(0.35, 0x9fdcff);
      sparks.burst(bead, heart.normal, 9, 1, 0.055, 1.6, BLUE);
      sound.play('dew', 1, panOf(bead.x));
    }
    water = Math.min(1, water + dt * rain * 0.07);
    // The toad's pool is one more place to drink, and keeps the stone round it damp enough to creep over.
    if (hollows.toad.settled) {
      const pool = hollows.list[2].place;
      toadFor += dt;
      field.grow(pool.x, pool.v, Math.min(3.4, 1.4 + toadFor * 0.05), dt * 0.09, dt * 0.05);
      if (Math.hypot(pool.x - x, pool.v - v) < 1.8) water = Math.min(1, water + dt * 0.4);
    }
  };

  const bloom = (dt: number, input: InputState): void => {
    emptyFor += dt;
    if (input.pressed('primary')) {
      const wet = rain > 0.2;
      if (!wet && water < BUD_COST) {
        if (emptyFor > 5) { voice.say('Buds need water. Drink at a drip or gather dew.', 4, true); emptyFor = 0; }
        sound.play('none');
        heart.kick(-0.45, 0xd9ff9a);
      } else {
        const made = flowers.bud(x, v, 1.35, wet ? 8 : 6);
        if (made === 0) {
          if (emptyFor > 5) { voice.say(flowers.full ? 'The wall holds every flower it can.' : 'This patch is full. Try some moss with no flowers yet.', 4, true); emptyFor = 0; }
          sound.play('none');
          heart.kick(-0.45, 0xd9ff9a);
        } else {
          if (!wet) water = Math.max(0, water - BUD_COST);
          sparks.burst(heart.at, heart.normal, 12, 1.1, 0.05, 0.4, LIME);
          budded += made;
          ripples.start(x, v, 2.3, 1);
          heart.kick(1, 0xe6ff9a);
          sound.play('bud');
          if (!wet && !toldBloom) { toldBloom = true; voice.say('Buds are set. They will open when it rains.', 5); }
        }
      }
    }
    if (rain > 0.3) {
      // A few flowers come up by themselves in any rain.
      selfBloom += dt;
      if (selfBloom > 3) { selfBloom = 0; flowers.bud(x, v, 1.7, 1); }
    }
    // Evening dew opens whatever is still in bud, so nothing set late is wasted.
    let lit = 0;
    const opened = flowers.update(dt, rain > 0.2 || time / DAY > 0.905, (at) => { if (lit < 4) { lit += 1; sparks.burst(at, heart.normal, 4, 0.6, 0.05, 0.2, PINK); } });
    for (let i = 0; i < Math.min(opened, 3); i += 1) sound.play('open', 1, Math.random() - 0.5);
  };

  const tend = (dt: number, input: InputState, t: number): void => {
    // What the snail would like just now.
    let now = -1;
    NEEDS.forEach((n, i) => { if (t >= n.from && t < n.to) now = i; });
    if (now !== need) {
      need = now;
      needMet = false;
      shelterFill = 0;
      if (need >= 0) voice.say(snail.met ? NEEDS[need].ask : 'Somewhere on the wall a snail is looking for shelter.', 7);
    }
    snail.wanting = need >= 0 && !needMet;
    if (need < 0) snail.cover = Math.max(0, snail.cover - dt * 0.6);
    const away = Math.hypot(snail.x - x, snail.v - v);
    if (!snail.met && away < 1.7) {
      snail.met = true;
      sound.play('meet');
      if (need < 0) voice.say('A snail. It follows the green, and its damp trail feeds the moss.', 5);
      else voice.say(NEEDS[need].ask, 6);
    }
    const holding = input.held('use');
    const nearSnail = snail.wanting && away < 2;
    tending = lerp(tending, holding ? 1 : 0, ease(8, dt));
    if (holding && nearSnail) {
      shelterFill = Math.min(1, shelterFill + dt / 2);
      snail.cover = Math.max(snail.cover, shelterFill * 0.98);
      field.grow(snail.x, snail.v, 1.2, dt * 1.6, dt * 0.7);
      if (shelterFill >= 1) {
        needMet = true;
        snail.cover = 1;
        shelters += 1;
        field.wave(snail.x, snail.v, 1.9, 1.3);
        sparks.burst(snail.at, heart.normal, 26, 1.3, 0.06, 0.5, GOLD);
        sound.play('shelter');
        ripples.start(snail.x, snail.v, 3.4, 1.2);
        heart.kick(0.8, 0xffe2a0);
        voice.say(NEEDS[need].thanks, 5, true);
      }
    } else {
      if (!needMet && shelterFill > 0) { shelterFill = Math.max(0, shelterFill - dt * 0.4); snail.cover = shelterFill * 0.98; }
    }
    // Away from the snail, tending lines a hollow, or raises spore stalks from the moss.
    lining = null;
    let raising = false;
    if (holding && !nearSnail) {
      const strength = water > 0.02 || rain > 0.1 ? 1 : 0.35;
      const hollow = hollows.near(x, v, HOLLOW_REACH);
      if (hollow && hollow.lined < 1) {
        lining = hollow;
        field.grow(hollow.place.x, hollow.place.v, 1.25, dt * 1.5 * strength, dt * 0.8 * strength);
        water = Math.max(0, water - dt * 0.05);
        if (Math.random() < dt * 16) sparks.add(hollow.seat.x + (Math.random() - 0.5) * 1.3, hollow.seat.y - 0.1, hollow.seat.z + 0.3, 0, 0.5 + Math.random() * 0.4, 0.2, 0.8, 0.055, 0.1, LIME.r, LIME.g, LIME.b);
        if (hollows.line(hollow, (dt / 2.6) * strength)) linedNow(hollow);
      } else {
        raising = true;
        field.grow(x, v, 0.8 + tending * 0.75, dt * 1.5 * strength, dt * 0.95 * strength);
        raiseFill += (dt / 1.8) * strength;
        if (raiseFill >= 1) {
          raiseFill = 0;
          const spot = spores.raise(x, v, 0.8, 1.55);
          if (spot) {
            raised += 1;
            spores.raised = raised;
            water = Math.max(0, water - STALK_COST);
            ripples.start(spot.x, spot.v, 1.6, 1);
            heart.kick(0.6, 0xffd98a);
            sound.play('raise');
          } else if (emptyFor > 5) { emptyFor = 0; voice.say('No room for more stalks here. Creep over the ripe ones.', 4, true); }
        }
      }
    }
    if (!raising) raiseFill = Math.max(0, raiseFill - dt * 1.5);
    snail.update(dt, x, v, kit.reducedMotion);
    if (snail.met && !snail.wanting) field.grow(snail.x, snail.v, 0.55, dt * 0.7, dt * 0.35);
  };

  /** The moss has lined a hollow, by hand or by spore. */
  const linedNow = (h: Hollow): void => {
    field.wave(h.place.x, h.place.v, 2.7, 1.5);
    ripples.start(h.place.x, h.place.v, 3.8, 1.3);
    sparks.burst(h.seat, heart.normal, 30, 1.5, 0.065, 0.5, GOLD);
    heart.kick(0.8, 0xffe2a0);
    sound.play('line', 1, panOf(h.place.x));
    const line = h.kind === 'bee' ? `The hollow is lined. A bee will come when ${BEE_FLOWERS} flowers are open round it.`
      : h.kind === 'wren' ? 'The hollow is lined. Something small and brown has noticed.'
        : 'The hollow is lined. A toad will come with the afternoon rain, or at dusk.';
    voice.say(line, 5.5, true);
  };

  const sow = (dt: number, input: InputState): void => {
    seekIn -= dt;
    if (seekIn < 0) { seekIn = 0.22; spores.seek(x, v, headX, headV, hollows.bare, Math.tan((camera.fov * Math.PI) / 360) * distance * camera.aspect - 0.6); }
    if (input.pressed('secondary')) {
      if (spores.held > 0) {
        spores.release(over3.copy(heart.at).addScaledVector(heart.normal, 0.4));
        ripples.start(x, v, 1.9, 0.9);
        sparks.burst(over3, heart.normal, 14, 1.3, 0.05, 0.3, GOLD);
        heart.kick(1.1, 0xffd98a);
        sound.play('spore', 1, panOf(spores.aim.x));
        seekIn = 0;
        if (!toldSpore) { toldSpore = true; voice.say('Away it goes. New moss comes up where it lands.', 4.5); }
      } else {
        if (emptyFor > 4) { emptyFor = 0; voice.say(`No spores in hand. Hold ${keys.tend} on moss to raise some.`, 4, true); }
        sound.play('none');
        heart.kick(-0.45, 0xffd98a);
      }
    }
    const from = spores.gather(x, v, 0.85);
    if (from) {
      sparks.burst(from, heart.normal, 20, 1.2, 0.055, 0.5, GOLD);
      ripples.start(x, v, 1.7, 0.8);
      heart.kick(0.6, 0xffd98a);
      sound.play('gather', 1, panOf(from.x));
      if (spores.held >= POUCH) voice.say(`You hold all the spores you can. Press ${keys.spores} to send them out.`, 4);
    }
    spores.update(dt, x, v, rain < 0.1, kit.reducedMotion, landed);
  };

  /** A spore comes down, the player's or the wren's, and a new cushion starts. */
  const landed = (px: number, pv: number, at: THREE.Vector3, normal: THREE.Vector3): void => {
    field.grow(px, pv, 0.8, 0.7, 0.5);
    field.wave(px, pv, 1.55, 1.5);
    ripples.start(px, pv, 2.8, 1.2);
    sparks.burst(at, normal, 22, 1.4, 0.06, 0.8, GOLD);
    sound.play('land', 1, panOf(px));
    const h = hollows.near(px, pv, 1);
    if (h && hollows.line(h, 0.5)) linedNow(h);
  };

  const happenings: HollowEvents = {
    arrived(h) {
      if (!running) return;
      sparks.burst(h.seat, heart.normal, 26, 1.5, 0.06, 0.4, GOLD);
      ripples.start(h.place.x, h.place.v, 4.5, 1.3);
      sound.play('guest', 1, panOf(h.place.x) * 0.6);
      voice.say(h.kind === 'bee' ? 'A bumblebee moves in. It will open buds for you, even in the dry.'
        : h.kind === 'wren' ? 'A wren moves in. It will carry spores to bare stone for you.'
          : 'A toad moves in and keeps a pool here. Drink from it when you like.', 6, true);
    },
    beeVisit(px, pv, at, bud) {
      if (!running) return;
      if (bud) {
        const n = flowers.wake(px, pv, 1.3, 4);
        sparks.burst(at, heart.normal, 10, 0.9, 0.055, 0.2, GOLD);
        ripples.start(px, pv, 1.8, 0.8);
        for (let i = 0; i < Math.min(n, 3); i += 1) sound.play('open', 1, panOf(px));
      } else {
        // On an open flower it leaves pollen, and two more buds come up beside it.
        flowers.bud(px, pv, 0.95, 2);
        sparks.burst(at, heart.normal, 5, 0.6, 0.045, 0.2, GOLD);
      }
    },
    wrenSow(px, pv, at, normal) {
      field.grow(px, pv, 0.7, 0.7, 0.4);
      field.wave(px, pv, 1.4, 1.4);
      ripples.start(px, pv, 2.4, 1);
      sparks.burst(at, normal, 14, 1.1, 0.055, 0.6, GOLD);
      sound.play('land', clamp(1 - Math.abs(px - x) / 14, 0.15, 0.6), panOf(px));
    },
    wrenSing(px) { sound.play('wren', clamp(1.1 - Math.abs(px - x) / 16, 0.12, 1), panOf(px)); },
    toadCroak(px) { sound.play('toad', clamp(1.1 - Math.abs(px - x) / 14, 0.08, 1), panOf(px)); },
  };

  const search = (dt: number): void => {
    finds.list.forEach((f) => {
      if (!f.found && Math.hypot(f.place.x - x, f.place.v - v) < 1) {
        f.found = true;
        f.shine = 1;
        found += 1;
        sparks.burst(f.at, heart.normal, 18, 1.1, 0.055, 0.6, GOLD);
        sound.play('find', 1, panOf(f.place.x));
        ripples.start(f.place.x, f.place.v, 2.2, 0.9);
        heart.kick(0.6, 0xffe2a0);
        voice.say(f.line, 6);
      }
      f.shine = Math.max(0, f.shine - dt * 0.6);
      f.piece.scale.setScalar(1.1 + (kit.reducedMotion ? 0 : Math.sin(f.shine * Math.PI) * 0.35));
    });
  };

  const tally = (): void => {
    score = Math.max(score, Math.floor(field.share * 1000) + drips.reached * 60 + flowers.opened * 3 + shelters * 120 + found * 50 + dewTaken * 2 + spores.sown * 12 + hollows.lined * 80 + hollows.guests * 120 + aims.met * 200);
  };

  const aim = (dt: number): void => {
    const met = aims.update(dt, { drips: drips.reached, flowers: flowers.opened, guests: hollows.guests, shelters, green: field.share * 100 });
    if (!met) return;
    voice.say(aims.met === aims.list.length ? 'That was the last of the aims. The rest of the day is yours.' : `${met.label}: done.`, 4);
    sound.play('aim');
    heart.kick(1.2, 0xffe2a0);
    ripples.start(x, v, 6, 1.3);
    sparks.burst(heart.at, heart.normal, 40, 2, 0.065, 0.6, GOLD);
  };

  const readouts = (dt: number, t: number): void => {
    const toad = hollows.list[2];
    const at = hollows.near(x, v, HOLLOW_REACH);
    kit.hud.objective(guide.line(dt, {
      t, raining: rain > 0.2, travelled, drips: drips.reached, raised, gathered: spores.gathered, held: spores.held, sown: spores.sown, budded,
      snail: !snail.met ? (Math.hypot(snail.x - x, snail.v - v) < 11 ? 'close' : 'unmet') : snail.wanting ? 'wants' : 'fine',
      atHollow: at !== null && at.lined < 1,
      beeWants: hollows.beeBuds,
      toadWaits: toad.lined >= 1 && !toad.taken && hollows.lined === hollows.list.length,
      hidden: finds.list.length - found,
      aims: aims.list,
    }, keys));
    kit.hud.meter('water', 'Water', water);
    kit.hud.meter('spores', 'Spores', spores.held / POUCH);
    kit.hud.counter('hour', 'Time', clockAt(t));
    kit.hud.counter('aims', 'Aims', `${aims.met}/${aims.list.length}`);
    kit.hud.counter('green', 'Green', `${Math.floor(field.share * 100)}%`);
    kit.hud.counter('flowers', 'Flowers', `${flowers.opened}`);

    // At most three signs: what matters now first, then what is near.
    signs.length = 0;
    const hint = guide.hint;
    let nearest = -1;
    let best = 1e9;
    drips.list.forEach((d, i) => {
      if (d.reached) return;
      const away = Math.hypot(d.place.x - x, d.place.v - v);
      if (away < best) { best = away; nearest = i; }
    });
    const ripe = spores.held < POUCH ? spores.nearest(x, v) : null;
    if (hint === 'stalk' && ripe) signs.push({ kind: 'stalk', at: spare.copy(ripe.at).setY(ripe.at.y + 0.85).clone(), strong: true });
    if (nearest >= 0) signs.push({ kind: 'drip', at: drips.list[nearest].from, strong: hint === 'drip' });
    const snailAway = Math.hypot(snail.x - x, snail.v - v);
    if ((snail.wanting && shelterFill <= 0) || (!snail.met && snailAway < 9) || (snail.met && snailAway > 6)) signs.push({ kind: 'snail', at: snail.above(over3), strong: hint === 'snail' || snail.wanting });
    let hollow: Hollow | null = null;
    let far = hint === 'hollow' ? 99 : 8;
    for (const h of hollows.list) {
      const wants = h.lined < 1 || (h.kind === 'bee' && !h.taken);
      const away = Math.hypot(h.place.x - x, h.place.v - v);
      if (wants && away < far) { far = away; hollow = h; }
    }
    if (hollow && lining === null) signs.push({ kind: 'hollow', at: hollow.sign, strong: hint === 'hollow' });
    if (signs.length > 3) signs.length = 3;
    let ring: { at: THREE.Vector3; fill: number } | null = null;
    if (shelterFill > 0 && !needMet) ring = { at: snail.at, fill: shelterFill };
    else if (lining) ring = { at: lining.seat, fill: lining.lined };
    else if (raiseFill > 0.06) ring = { at: heart.at, fill: raiseFill };
    drawOverlay(kit.hud.canvas, kit.hud.layout(), { camera, signs, aims: aims.list, t, showers, time: clock, calm: kit.reducedMotion, ring });
  };

  function aimCamera(dt: number, snap: boolean): void {
    const over1 = topness(x, v);
    spare.copy(heart.at).addScaledVector(heart.normal, 0.35);
    spare.x += clamp(vx * 0.45, -0.8, 0.8) - aside;
    spare.y += lerp(0.25, 0.1, over1);
    focus.lerp(spare, snap ? 1 : ease(3.6, dt));
    const slope = 0.088 * Math.cos(x * 0.11);
    let across = clamp(yaw + lead - slope, -1.25, 1.25);
    let tilt = clamp(lerp(0.1, 0.52, over1) + pitch, -0.22, 1.15);
    const back = distance * lerp(1, 0.94, over1) * (1 + farewell * 0.75);
    tilt = lerp(tilt, 0.16, farewell);
    // Where the wall stands between, as beside the slump, look from higher and more from the front.
    for (let tries = 0; tries < 9; tries += 1) {
      eye.set(Math.sin(across) * Math.cos(tilt), Math.sin(tilt), Math.cos(across) * Math.cos(tilt));
      let hidden = false;
      for (let k = 1.1; k < back && !hidden; k += 0.55) hidden = blocked(spare.copy(focus).addScaledVector(eye, k), 0.42);
      if (!hidden) break;
      across *= 0.84;
      tilt = Math.min(1.15, tilt + 0.07);
    }
    eye.multiplyScalar(back).add(focus);
    eye.y = Math.max(0.55, eye.y);
    camera.position.lerp(eye, snap ? 1 : ease(9, dt));
    camera.lookAt(focus);
  }

  const world = (dt: number, t: number): void => {
    clock += dt;
    shared.uTime.value = clock;
    shared.uWet.value = lerp(shared.uWet.value, Math.min(1, rain * 1.3), ease(rain > 0.1 ? 0.7 : 0.16, dt));
    field.update(dt, rain);
    // The sun comes out while the last of the rain still falls: that is when there is a rainbow.
    let arch = 0;
    for (const s of showers) arch = Math.max(arch, smooth(s.to - 0.02, s.to, t) * smooth(s.to + 0.085, s.to + 0.03, t) * s.hard);
    bow = lerp(bow, Math.min(1, arch * 1.5), ease(0.8, dt));
    sky.update(dt, t, cloud, bow, focus);
    around.update(dt, cloud);
    grade.uRain.value = cloud;
    grade.uDusk.value = sky.dusk;
    grade.uTime.value = clock % 61;
    garden.update(sky.dusk, shared.uWet.value);
    ripples.update(dt, kit.reducedMotion);
    flowers.light(sky.dusk);
    hollows.update(dt, { clock, t, rain, calm: kit.reducedMotion, x, v }, happenings);
    hours.update(dt, clock, t, rain, shared.uWet.value, heart.at, kit.reducedMotion, { direction: sky.direction, sun: sky.sun.color, haze: sky.fog.color, clear: 1 - cloud });
    heart.update(dt, { x, v, vx, vv, water, tending, rain, calm: kit.reducedMotion }, sky.dusk);
    drips.update(dt, rain, (i) => {
      const d = drips.list[i];
      const near = clamp(1 - Math.hypot(d.place.x - x, d.place.v - v) / 11, 0, 1);
      if (near > 0.02) sound.play('drip', near * near, panOf(d.place.x));
    });
    dew.update(dt);
    rainfall.update(dt, rain, camera.position, sky.light, wall, x, v, sparks);
    sparks.update(dt);
    butterflies.update(dt, clock, (1 - cloud) * (1 - sky.dusk) * smooth(0.04, 0.12, t), heart.at);
    fireflies.update(clock, sky.dusk);
    let stream = 0;
    let streamAt = x;
    for (const d of drips.list) { const near = clamp(1.15 - Math.hypot(d.place.x - x, d.place.v - v) / 5, 0, 1) * (d.reached ? 1 : 0.45); if (near > stream) { stream = near; streamAt = d.place.x; } }
    if (hollows.toad.settled) { const pool = hollows.list[2].place; const near = clamp(1.1 - Math.hypot(pool.x - x, pool.v - v) / 5, 0, 1); if (near > stream) { stream = near; streamAt = pool.x; } }
    sound.update(dt, { t, rain, water: stream, waterPan: panOf(streamAt), dusk: sky.dusk, growing: tending, speed: clamp(Math.hypot(vx, vv) / MOSS_SPEED, 0, 1), share: field.share, hum: hollows.bee.hum * clamp(1.2 - hollows.bee.group.position.distanceTo(heart.at) / 9, 0, 1), humPan: panOf(hollows.bee.group.position.x) });
  };

  const finish = (): void => {
    running = false;
    over = true;
    tally();
    clearOverlay(kit.hud.canvas);
    sound.play('evening');
    voice.clear();
    const green = Math.max(1, Math.round(field.share * 100));
    const names = hollows.list.filter((h) => h.taken).map((h) => h.kind);
    const home = names.length === 0 ? 'The hollows are quiet tonight.' : names.length === 1 ? `The ${names[0]} is home.` : names.length === 2 ? `The ${names[0]} and the ${names[1]} are home.` : 'The bee, the wren and the toad are home.';
    const last = need === NEEDS.length - 1 && needMet ? ' The snail is asleep in the moss.' : '';
    const sown = spores.sown === 0 ? '' : ` You sent out ${spores.sown} ${spores.sown === 1 ? 'spore' : 'spores'}.`;
    kit.end({
      won: true,
      title: 'Dusk settles on the wall',
      reason: `${home}${last}${sown}`,
      results: [
        { label: 'Aims met', value: `${aims.met} of ${aims.list.length}` },
        { label: 'Wall green', value: `${green}%` },
        { label: 'Flowers opened', value: `${flowers.opened}` },
        { label: 'Drips', value: `${drips.reached} of ${drips.list.length}` },
        { label: 'Snail sheltered', value: `${shelters} of ${NEEDS.length}` },
        { label: 'Old things found', value: `${found} of ${finds.list.length}` },
      ],
    });
  };

  // ---- drawing --------------------------------------------------------------
  // The last touch on the picture: a little shade at the corners, cooler in rain and at dusk, and grain fine enough only to keep the sky from banding.
  const grade = { tDiffuse: { value: null }, uRain: { value: 0 }, uDusk: { value: 0 }, uTime: { value: 0 } };
  const gradeMat = new THREE.ShaderMaterial({
    uniforms: grade,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uRain; uniform float uDusk; uniform float uTime; varying vec2 vUv;
      void main() {
        vec3 c = texture2D( tDiffuse, vUv ).rgb;
        float grey = dot( c, vec3( 0.299, 0.587, 0.114 ) );
        c = mix( vec3( grey ), c, 1.05 - uRain * 0.16 );
        c *= mix( vec3( 1.015, 1.0, 0.975 ), vec3( 0.965, 0.995, 1.04 ), max( uRain, uDusk * 0.7 ) );
        c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.12 );
        vec2 off = vUv - 0.5;
        c *= 1.0 - smoothstep( 0.28, 0.95, dot( off, off ) * 2.2 ) * 0.26;
        c += ( fract( sin( dot( gl_FragCoord.xy + uTime, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5 ) / 160.0;
        gl_FragColor = vec4( c, 1.0 );
      }`,
  });
  const size = new THREE.Vector2();
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.26, 0.65, 1.05));
      composer.addPass(new OutputPass());
      composer.addPass(new ShaderPass(gradeMat));
    }
    const key = `${size.x}x${size.y}`;
    if (key !== composedAt) {
      composedAt = key;
      // The composer multiplies by the renderer's ratio, and these are already real pixels.
      composer.setPixelRatio(1);
      composer.setSize(size.x, size.y);
    }
    composer.render();
  };

  const resize = (width: number, height: number): void => {
    const tall = height / Math.max(1, width);
    // An upright phone sees a narrow slice, so it stands back and looks wider.
    camera.fov = tall > 1.2 ? 62 : tall > 0.8 ? 55 : 48;
    distance = tall > 1.2 ? 8.4 : 7.4;
    camera.updateProjectionMatrix();
  };

  const snapshot = (): RunSnapshot => ({
    score,
    progress: clamp(time / DAY, 0, 1),
    health: 1,
    stats: {
      water: Math.round(water * 100), greenPercent: Math.floor(field.share * 1000) / 10, dripsReached: drips.reached, dripsTotal: drips.list.length,
      budsWaiting: flowers.buds, flowersOpen: flowers.opened, snailMet: snail.met ? 1 : 0, snailSheltered: shelters, thingsFound: found,
      dewGathered: dewTaken, sporesHeld: spores.held, sporesGathered: spores.gathered, sporesSown: spores.sown, stalksRaised: raised, hollowsLined: hollows.lined, guests: hollows.guests, aimsMet: aims.met, aimsTotal: aims.list.length,
      dayHour: Math.round((6 + (time / DAY) * 15) * 100) / 100, raining: rain > 0.2 ? 1 : 0, distance: Math.round(travelled * 10) / 10, wallX: Math.round(x * 100) / 100, wallUp: Math.round(v * 100) / 100,
    },
  });

  suit();
  showcase();

  return {
    scene,
    camera,
    start,
    update(dt, input) {
      if (!running) return;
      time = Math.min(DAY, time + dt);
      const t = time / DAY;
      keys = keysFor(input.device);
      farewell = smooth(0.972, 1, t);
      rain = rainAt(t);
      cloud = cloudAt(t);
      move(dt, input);
      drink(dt);
      bloom(dt, input);
      tend(dt, input, t);
      sow(dt, input);
      search(dt);
      // Dew goes by mid-morning, and each shower leaves some more behind.
      showers.forEach((s, i) => {
        if (laterDew === i * 2 && t > s.from) { dew.dry(); laterDew += 1; }
        if (laterDew === i * 2 + 1 && t > s.to - 0.01) { dew.settle(wall, rand); laterDew += 1; }
      });
      while (moment < MOMENTS.length && t > MOMENTS[moment].t) { voice.say(MOMENTS[moment].line, 5); moment += 1; }
      aim(dt);
      tally();

      // Look: the player's own turn is kept, and slowly given back once they are moving and hands-off.
      const looking = Math.abs(input.look.x) + Math.abs(input.look.y) > 0.0004;
      yaw = clamp(yaw - input.look.x, -1.25, 1.25);
      pitch = clamp(pitch - input.look.y, -0.6, 0.75);
      still = looking ? 0 : still + dt;
      const speed = Math.hypot(vx, vv);
      if (still > 3.5 && speed > 0.25) { yaw = lerp(yaw, 0, ease(0.7, dt)); pitch = lerp(pitch, 0, ease(0.7, dt)); }
      lead = lerp(lead, speed > 0.25 ? clamp(-vx * 0.55, -0.46, 0.46) : lead, ease(0.9, dt));
      aimCamera(dt, false);
      world(dt, t);
      readouts(dt, t);
      voice.update(dt);
      if (time >= DAY) finish();
    },
    idle(dt) {
      // On the end screen the dusk goes on. Behind the title, one long golden evening.
      if (!over && !showing) { running = false; clearOverlay(kit.hud.canvas); showcase(); }
      if (over) clearOverlay(kit.hud.canvas);
      rain = 0;
      cloud = lerp(cloud, 0.03, ease(0.5, dt));
      vx = 0; vv = 0; tending = 0;
      const drift = kit.reducedMotion ? 0 : clock;
      yaw = lerp(yaw, over ? Math.sin(drift * 0.07) * 0.5 : -0.62 + Math.sin(drift * 0.08) * 0.26, ease(0.8, dt));
      pitch = lerp(pitch, over ? 0.12 : 0.02 + Math.sin(drift * 0.06) * 0.06, ease(0.8, dt));
      lead = lerp(lead, 0, ease(0.6, dt));
      // The kit's panel stands on the left of a wide view, and in the middle of a phone.
      aside = lerp(aside, camera.aspect > 1.1 ? 2.4 : 0, ease(1.2, dt));
      flowers.update(dt, false, () => {});
      spores.update(dt, x, v, false, kit.reducedMotion, landed);
      snail.update(dt, x, v, kit.reducedMotion);
      aimCamera(dt, false);
      world(dt, over ? 1 : 0.775);
    },
    snapshot,
    render,
    resize,
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Moss',
  tagline: 'One slow day on an old stone wall',
  briefing: 'You are a patch of moss, and you have one day. Creep to the drips and drink, set buds that bloom in the rain, send spores to bare stone, and shelter a snail from the weather. The day ends at dusk, and nothing here can go wrong.',
  theme: { accent: '#c3dc6e', ink: '#f4f1e2', surface: '#141c12' },
  actions: { primary: 'Bloom', secondary: 'Spores', use: 'Tend' },
  setup,
};
