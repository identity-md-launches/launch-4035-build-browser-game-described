// Moss. You are a patch of moss on an old stone wall, for one day.
//
// Creep over the stone and green follows you. Drink at the drips, gather dew,
// set buds that open when it rains, and give a snail somewhere to be when the
// weather is too much for it. At dusk the day ends. Nothing here can be lost.
//
// This file is the rules of the day. The wall is in wall.ts, the green in
// moss.ts, the player in heart.ts, and the rest in the file it is named for.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunSnapshot } from '../platform/kit/types';
import { Flowers } from './flowers';
import { buildGarden } from './garden';
import { Heart } from './heart';
import { buildFinds, Butterflies, Fireflies } from './life';
import { buildTufts, MossField, mossUniforms, wallMaterial } from './moss';
import { clearOverlay, drawOverlay, type Sign } from './overlay';
import { Sky, surroundings } from './sky';
import { Snail, SNAIL_START } from './snail';
import { createSound } from './sound';
import { clamp, DENSITY, ease, lerp, makeRng, smooth } from './util';
import { blocked, farthest, REACH, START, topness, Wall } from './wall';
import { Dew, DRIPS, Drips, Rain, Sparks } from './water';

/** Seconds from dawn to dusk. */
const DAY = 300;
const BARE_SPEED = 0.66;
const MOSS_SPEED = 1.65;
const DRIP_REACH = 1.05;
const BUD_COST = 0.1;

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
  scene.environment = surroundings(kit);

  const wall = new Wall(19);
  const field = new MossField();
  for (const d of DRIPS) field.wetStreak(d.x, d.v + 1.1);
  const shared = mossUniforms(kit, field);
  const tufts = buildTufts(kit, wall, shared);
  scene.add(wall.build(kit, wallMaterial(kit, shared)), tufts.group);
  const garden = buildGarden(kit, shared);
  scene.add(garden.group);
  const sky = new Sky(kit, scene);
  const sparks = new Sparks(kit, kit.quality === 'low' ? 160 : 420);
  const drips = new Drips(kit, wall, sparks);
  const dew = new Dew(kit);
  const rainfall = new Rain(kit);
  const heart = new Heart(kit, wall);
  const flowers = new Flowers(kit, wall, field, shared);
  const snail = new Snail(kit, wall, field);
  const finds = buildFinds(kit, wall);
  const butterflies = new Butterflies(kit, flowers);
  const fireflies = new Fireflies(kit);
  scene.add(sparks.points, drips.group, dew.mesh, rainfall.lines, heart.group, flowers.group, snail.group, finds.group, butterflies.group, fireflies.points);
  const sound = createSound(kit);

  const LIME = new THREE.Color(0.5, 0.65, 0.2);
  const GOLD = new THREE.Color(0.8, 0.6, 0.25);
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
  let deviceWord = 'E';
  let bloomWord = 'F';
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
    drips.reset();
    dew.clear();
    for (const f of finds.list) { f.found = false; f.shine = 0; }
    vx = 0; vv = 0; water = 0.5; tending = 0; shelterFill = 0; rain = 0; cloud = 0; bow = 0;
    dewTaken = 0; shelters = 0; found = 0; travelled = 0; need = -1; needMet = false; laterDew = 0; selfBloom = 0;
    emptyFor = 9; toldBloom = false; score = 0; time = 0;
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
    for (let i = 0; i < 120; i += 1) flowers.update(0.05, true);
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
    kit.hud.say('Dawn. Creep over the stone and moss will follow you.', 6);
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
        kit.hud.say(left === 0 ? 'Every drip on the wall feeds you now.' : 'You drink. Moss runs out from the drip.', 4);
      }
      water = Math.min(1, water + dt * 0.4);
    });
    const bead = dew.take(x, v, 0.62);
    if (bead) {
      dewTaken += 1;
      water = Math.min(1, water + 0.075);
      sparks.burst(bead, heart.normal, 9, 1, 0.055, 1.6, BLUE);
      sound.play('dew', 1, panOf(bead.x));
    }
    water = Math.min(1, water + dt * rain * 0.07);
  };

  const bloom = (dt: number, input: InputState): void => {
    emptyFor += dt;
    if (input.pressed('primary')) {
      const wet = rain > 0.2;
      if (!wet && water < BUD_COST) {
        if (emptyFor > 5) { kit.hud.say('Buds need water. Drink at a drip or gather dew.', 4); emptyFor = 0; }
        sound.play('none');
      } else {
        const made = flowers.bud(x, v, 1.35, wet ? 9 : 7);
        if (made === 0) {
          if (emptyFor > 5) { kit.hud.say('This patch is full. Try some moss with no flowers yet.', 4); emptyFor = 0; }
          sound.play('none');
        } else {
          if (!wet) water = Math.max(0, water - BUD_COST);
          sparks.burst(heart.at, heart.normal, 12, 1.1, 0.05, 0.4, LIME);
          sound.play('bud');
          if (!wet && !toldBloom) { toldBloom = true; kit.hud.say('Buds are set. They will open when it rains.', 5); }
        }
      }
    }
    if (rain > 0.3) {
      // A few flowers come up by themselves in any rain.
      selfBloom += dt;
      if (selfBloom > 1.6) { selfBloom = 0; flowers.bud(x, v, 1.7, 1); }
    }
    const opened = flowers.update(dt, rain > 0.2);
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
      if (need >= 0) kit.hud.say(snail.met ? NEEDS[need].ask : 'Somewhere on the wall a snail is looking for shelter.', 7);
    }
    snail.wanting = need >= 0 && !needMet;
    if (need < 0) snail.cover = Math.max(0, snail.cover - dt * 0.6);
    const away = Math.hypot(snail.x - x, snail.v - v);
    if (!snail.met && away < 1.7) {
      snail.met = true;
      sound.play('meet');
      if (need < 0) kit.hud.say('A snail. It will follow you wherever the moss is.', 5);
      else kit.hud.say(NEEDS[need].ask, 6);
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
        kit.hud.say(NEEDS[need].thanks, 5);
      }
    } else {
      if (!needMet && shelterFill > 0) { shelterFill = Math.max(0, shelterFill - dt * 0.4); snail.cover = shelterFill * 0.98; }
      if (holding) {
        const strength = water > 0.02 || rain > 0.1 ? 1 : 0.3;
        field.grow(x, v, 0.8 + tending * 0.75, dt * 1.5 * strength, dt * 0.95 * strength);
        water = Math.max(0, water - dt * 0.045);
      }
    }
    snail.update(dt, x, v, kit.reducedMotion);
  };

  const search = (dt: number): void => {
    finds.list.forEach((f) => {
      if (!f.found && Math.hypot(f.place.x - x, f.place.v - v) < 1) {
        f.found = true;
        f.shine = 1;
        found += 1;
        sparks.burst(f.at, heart.normal, 18, 1.1, 0.055, 0.6, GOLD);
        sound.play('find', 1, panOf(f.place.x));
        kit.hud.say(f.line, 6);
      }
      f.shine = Math.max(0, f.shine - dt * 0.6);
      f.piece.scale.setScalar(1.1 + (kit.reducedMotion ? 0 : Math.sin(f.shine * Math.PI) * 0.35));
    });
  };

  const tally = (): void => {
    score = Math.max(score, Math.floor(field.share * 1000) + drips.reached * 60 + flowers.opened * 3 + shelters * 120 + found * 50 + dewTaken * 2);
  };

  const readouts = (t: number): void => {
    let goal = 'Spread, bloom and wander until dusk';
    if (snail.wanting && snail.met) goal = `Shelter the snail: hold ${deviceWord} beside it`;
    else if (rain > 0.2) goal = `Rain. Press ${bloomWord} to bloom`;
    else if (time < 14) goal = 'Creep over the stone';
    else if (drips.reached < drips.list.length) goal = 'Creep to a drip and drink';
    else if (!snail.met) goal = 'Find the snail';
    kit.hud.objective(goal);
    kit.hud.meter('water', 'Water', water);
    kit.hud.counter('green', 'Wall green', `${Math.floor(field.share * 100)}%`);
    kit.hud.counter('flowers', 'Flowers', `${flowers.opened}`);

    signs.length = 0;
    let nearest = -1;
    let best = 1e9;
    drips.list.forEach((d, i) => {
      if (d.reached) return;
      const away = Math.hypot(d.place.x - x, d.place.v - v);
      if (away < best) { best = away; nearest = i; }
    });
    if (nearest >= 0) signs.push({ kind: 'drip', at: drips.list[nearest].from, strong: !snail.wanting });
    const snailAway = Math.hypot(snail.x - x, snail.v - v);
    if ((snail.wanting && shelterFill <= 0) || (!snail.met && snailAway < 9) || (snail.met && snailAway > 6)) signs.push({ kind: 'snail', at: snail.above(over3), strong: snail.wanting });
    drawOverlay(kit.hud.canvas, kit.hud.layout(), {
      camera, signs, t, showers, time: clock, calm: kit.reducedMotion,
      ring: shelterFill > 0 && !needMet ? { at: snail.at, fill: shelterFill } : null,
    });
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
    const back = distance * lerp(1, 0.94, over1);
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
    garden.update(sky.dusk, shared.uWet.value);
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
    sound.update(dt, { t, rain, dusk: sky.dusk, growing: tending, speed: clamp(Math.hypot(vx, vv) / MOSS_SPEED, 0, 1), share: field.share });
  };

  const finish = (): void => {
    running = false;
    over = true;
    tally();
    clearOverlay(kit.hud.canvas);
    sound.play('evening');
    const green = Math.max(1, Math.round(field.share * 100));
    const last = shelters > 0 && needMet ? 'The snail is asleep in the moss.' : 'Somewhere below, a drip is still falling.';
    kit.end({
      won: true,
      title: 'Dusk settles on the wall',
      reason: `The light goes and the stone keeps a little warmth. ${last}`,
      results: [
        { label: 'Wall green', value: `${green}%` },
        { label: 'Drips', value: `${drips.reached} of ${drips.list.length}` },
        { label: 'Flowers', value: `${flowers.opened}` },
        { label: 'Shelters', value: `${shelters} of ${NEEDS.length}` },
        { label: 'Old things', value: `${found} of ${finds.list.length}` },
        { label: 'Dew beads', value: `${dewTaken}` },
      ],
    });
  };

  // ---- drawing --------------------------------------------------------------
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
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.22, 0.6, 1.0));
      composer.addPass(new OutputPass());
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
      dewGathered: dewTaken, raining: rain > 0.2 ? 1 : 0, distance: Math.round(travelled * 10) / 10, wallX: Math.round(x * 100) / 100, wallUp: Math.round(v * 100) / 100,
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
      deviceWord = input.device === 'touch' ? 'Tend' : input.device === 'gamepad' ? 'X' : 'E';
      bloomWord = input.device === 'touch' ? 'Bloom' : input.device === 'gamepad' ? 'the right trigger' : 'F';
      rain = rainAt(t);
      cloud = cloudAt(t);
      move(dt, input);
      drink(dt);
      bloom(dt, input);
      tend(dt, input, t);
      search(dt);
      // Dew goes by mid-morning, and each shower leaves some more behind.
      showers.forEach((s, i) => {
        if (laterDew === i * 2 && t > s.from) { dew.dry(); laterDew += 1; }
        if (laterDew === i * 2 + 1 && t > s.to - 0.01) { dew.settle(wall, rand); laterDew += 1; }
      });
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
      readouts(t);
      if (time >= DAY) finish();
    },
    idle(dt) {
      // On the end screen the dusk goes on. Behind the title, one long afternoon.
      if (!over && !showing) { running = false; clearOverlay(kit.hud.canvas); showcase(); }
      rain = 0;
      cloud = lerp(cloud, 0.03, ease(0.5, dt));
      vx = 0; vv = 0; tending = 0;
      const drift = kit.reducedMotion ? 0 : clock;
      yaw = lerp(yaw, over ? Math.sin(drift * 0.07) * 0.5 : -0.62 + Math.sin(drift * 0.08) * 0.26, ease(0.8, dt));
      pitch = lerp(pitch, over ? 0.12 : 0.02 + Math.sin(drift * 0.06) * 0.06, ease(0.8, dt));
      lead = lerp(lead, 0, ease(0.6, dt));
      // The kit's panel stands on the left of a wide view, and in the middle of a phone.
      aside = lerp(aside, camera.aspect > 1.1 ? 2.4 : 0, ease(1.2, dt));
      flowers.update(dt, false);
      snail.update(dt, x, v, kit.reducedMotion);
      aimCamera(dt, false);
      world(dt, over ? 1 : 0.68);
    },
    snapshot,
    render,
    resize,
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Moss',
  tagline: 'A patch of moss, an old stone wall, one day',
  briefing: 'Creep over the stone toward the drips and drink. Set buds, and they open when it rains. Give the snail shelter when the weather is too much for it. The day ends at dusk, and nothing here can go wrong.',
  theme: { accent: '#c3dc6e', ink: '#f4f1e2', surface: '#141c12' },
  actions: { primary: 'Bloom', use: 'Tend' },
  setup,
};
