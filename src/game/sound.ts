// Every sound is made here from oscillators and noise: the air, birds in the
// morning, rain on stone with far-off thunder, swallows in the gold light,
// crickets and an owl at dusk, a slow quiet music that changes with the hour,
// and a small note for each thing the moss does. All of it goes to the kit's output.
import type { Kit } from '../platform/kit/types';
import { clamp, lerp } from './util';

export type Note = 'drip' | 'dew' | 'reach' | 'bud' | 'open' | 'shelter' | 'meet' | 'find' | 'none' | 'evening' | 'start' | 'raise' | 'gather' | 'spore' | 'land' | 'line' | 'guest' | 'aim' | 'wren' | 'toad';

export interface Air { t: number; rain: number; dusk: number; growing: number; speed: number; share: number; hum: number; humPan: number;
  /** How close running water is, 0 to 1, and to which side. */
  water: number; waterPan: number }

export interface Sound {
  update(dt: number, air: Air): void;
  /** gain 0 to 1, pan -1 to 1. */
  play(note: Note, gain?: number, pan?: number): void;
}

const ROOT = 174.61; // F
const pitch = (n: number): number => ROOT * Math.pow(2, n / 12);
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
/** Four voices to a chord, four chords to a round: one round for fair weather, one for rain, one for the evening. */
const FAIR: number[][] = [[-12, -5, 4, 9], [-10, -3, 2, 7], [-15, -3, 0, 7], [-7, 0, 5, 9]];
const RAINY: number[][] = [[-15, -3, 4, 7], [-19, -7, 0, 9], [-17, -5, 2, 5], [-20, -3, 0, 4]];
const EVENING: number[][] = [[-12, -5, 2, 7], [-19, -7, 0, 4], [-15, -8, 0, 4], [-17, -5, 0, 5]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Everything meets in one soft limiter, so a busy moment swells and never cracks.
  const mix = ctx.createDynamicsCompressor();
  mix.threshold.value = -16;
  mix.knee.value = 14;
  mix.ratio.value = 4;
  mix.attack.value = 0.008;
  mix.release.value = 0.3;
  mix.connect(out);
  const dry = ctx.createGain();
  dry.connect(mix);
  const length = Math.floor(ctx.sampleRate * 3);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.4);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  room.connect(wet).connect(mix);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  const bed = (kind: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(dry);
    source.start(0, Math.random() * 2);
    return { gain, filter };
  };
  const air = bed('bandpass', 380, 0.5);
  const leaves = bed('bandpass', 2600, 0.6);
  const rainHigh = bed('highpass', 3200, 0.4);
  const rainLow = bed('bandpass', 700, 0.5);
  const creep = bed('bandpass', 1500, 1.1);
  // Water over stone: a narrow band that never sits still.
  const runnel = bed('bandpass', 1300, 5);
  const runnelPlace = ctx.createStereoPanner();
  runnel.gain.disconnect();
  runnel.gain.connect(runnelPlace).connect(dry);

  // The bee: two low reeds a hair apart, heard only while it is on the wing.
  const humGain = ctx.createGain();
  humGain.gain.value = 0;
  const humPlace = ctx.createStereoPanner();
  const humFilter = ctx.createBiquadFilter();
  humFilter.type = 'bandpass';
  humFilter.frequency.value = 420;
  humFilter.Q.value = 0.8;
  humFilter.connect(humGain).connect(humPlace).connect(dry);
  const reeds = [148, 151.5].map((f) => { const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = f; osc.connect(humFilter); osc.start(); return osc; });

  // The pad: soft triangles through a filter that opens with the green.
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 500;
  const pad = ctx.createGain();
  pad.gain.value = 0;
  padFilter.connect(pad).connect(dry);
  pad.connect(room);
  const voices = FAIR[0].map((n, i) => [-4, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = i === 0 ? 'sine' : 'triangle';
    osc.frequency.value = pitch(n);
    osc.detune.value = cents;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

  const tone = (type: OscillatorType, from: number, to: number, start: number, long: number, peak: number, echo: number, pan = 0, attack = 0.006): void => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + long * 0.7);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + long);
    const place = ctx.createStereoPanner();
    place.pan.value = clamp(pan, -1, 1);
    osc.connect(gain).connect(place).connect(dry);
    if (echo > 0) { const send = ctx.createGain(); send.gain.value = echo; place.connect(send).connect(room); }
    osc.start(start);
    osc.stop(start + long + 0.05);
  };
  const pluck = (n: number, start: number, peak: number, pan = 0): void => {
    tone('sine', pitch(n), pitch(n), start, 2.2, peak, 0.8, pan);
    tone('triangle', pitch(n + 12), pitch(n + 12), start, 0.7, peak * 0.22, 0.5, pan);
  };

  let clock = 0;
  let chord = 0;
  let chordAt = 0;
  let pluckAt = 0;
  let birdAt = 0;
  let cricketAt = 0;
  let patterAt = 0;
  let step = 4;
  let thunderAt = 0;
  let owlAt = 0;
  // The tune: a short phrase, said two or three times with small changes, then a rest and a new one.
  let phrase: Array<{ step: number; long: number }> = [];
  let said = 0;
  let inPhrase = 0;
  const compose = (): void => {
    phrase = [];
    const count = 4 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i += 1) {
      step = clamp(step + Math.floor(Math.random() * 5) - 2, 1, SCALE.length - 2);
      phrase.push({ step, long: [0.75, 0.75, 1.5, 1.5, 2.25][Math.floor(Math.random() * 5)] });
    }
    said = 2 + Math.floor(Math.random() * 2);
  };

  /** Thunder over the hills: noise let fall slowly through a low filter. */
  const thunder = (start: number): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    source.playbackRate.value = 0.5;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(190, start);
    filter.frequency.exponentialRampToValueAtTime(55, start + 4);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    let at = start;
    for (let i = 0; i < 4; i += 1) {
      at += 0.25 + Math.random() * 0.55;
      gain.gain.linearRampToValueAtTime(0.34 * (1 - i * 0.2) * (0.6 + Math.random() * 0.4), at);
      at += 0.25 + Math.random() * 0.3;
      gain.gain.linearRampToValueAtTime(0.09, at);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 2.4);
    const place = ctx.createStereoPanner();
    place.pan.value = Math.random() * 1.4 - 0.7;
    source.connect(filter).connect(gain).connect(place).connect(dry);
    place.connect(room);
    source.start(start, Math.random());
    source.stop(at + 2.6);
  };

  const owl = (start: number): void => {
    const pan = Math.random() * 1.4 - 0.7;
    [[0, 0.42], [0.95, 0.16], [1.2, 0.16], [1.45, 0.7]].forEach(([at, long]) => tone('sine', 392, 372, start + at, long, 0.034, 1, pan, 0.05));
  };

  const bird = (start: number): void => {
    const pan = Math.random() * 1.6 - 0.8;
    const f = 2300 + Math.random() * 1900;
    const kind = Math.floor(Math.random() * 3);
    const count = 2 + Math.floor(Math.random() * 5);
    const loud = 0.012 + Math.random() * 0.02;
    for (let i = 0; i < count; i += 1) {
      const at = start + i * (kind === 0 ? 0.13 : 0.21);
      if (kind === 0) tone('sine', f * (1 + (i % 2) * 0.22), f * (0.86 + (i % 2) * 0.3), at, 0.11, loud, 0.7, pan, 0.012);
      else if (kind === 1) tone('sine', f * 0.8, f * 1.25, at, 0.16, loud, 0.8, pan, 0.03);
      else tone('sine', f * (1.2 - i * 0.07), f * (1.1 - i * 0.07), at, 0.18, loud, 0.8, pan, 0.02);
    }
  };

  return {
    update(dt, s) {
      clock += dt;
      const now = ctx.currentTime;
      const day = 1 - s.dusk;
      air.gain.gain.setTargetAtTime(0.05 + Math.sin(clock * 0.21) * 0.018 + s.rain * 0.03, now, 0.5);
      air.filter.frequency.setTargetAtTime(360 + Math.sin(clock * 0.13) * 130, now, 0.6);
      leaves.gain.gain.setTargetAtTime(0.012 + Math.max(0, Math.sin(clock * 0.33) * Math.sin(clock * 0.11)) * 0.026, now, 0.5);
      rainHigh.gain.gain.setTargetAtTime(s.rain * 0.075, now, 0.6);
      rainLow.gain.gain.setTargetAtTime(s.rain * 0.11, now, 0.6);
      creep.gain.gain.setTargetAtTime(s.speed * 0.014 + s.growing * 0.04, now, 0.12);
      creep.filter.frequency.setTargetAtTime(1100 + s.growing * 900 + Math.sin(clock * 9) * 200, now, 0.1);
      runnel.gain.gain.setTargetAtTime(s.water * 0.17, now, 0.4);
      runnel.filter.frequency.setTargetAtTime(900 + Math.random() * 1500, now, 0.05);
      runnelPlace.pan.setTargetAtTime(clamp(s.waterPan, -1, 1), now, 0.3);
      humGain.gain.setTargetAtTime(s.hum * 0.03, now, 0.25);
      humPlace.pan.setTargetAtTime(clamp(s.humPan, -1, 1), now, 0.2);
      reeds.forEach((osc, i) => osc.frequency.setTargetAtTime(148 + i * 3.5 + Math.sin(clock * 2.7) * 9, now, 0.1));
      padFilter.frequency.setTargetAtTime(420 + s.share * 1500 + day * 160, now, 1.5);
      pad.gain.setTargetAtTime(0.03 + s.share * 0.02, now, 2);

      if (now >= chordAt) {
        chordAt = now + 11;
        chord = (chord + 1) % FAIR.length;
        const round = s.dusk > 0.35 ? EVENING : s.rain > 0.35 ? RAINY : FAIR;
        voices.forEach((pair, v) => pair.forEach((osc) => osc.frequency.setTargetAtTime(pitch(round[chord][v]), now, 1.8)));
      }
      if (pluckAt < now - 1) { pluckAt = now + 1.2; inPhrase = 0; said = 0; }
      while (pluckAt < now + 0.12) {
        if (said <= 0) compose();
        const n = phrase[inPhrase];
        const at = Math.random() < 0.16 ? clamp(n.step + (Math.random() < 0.5 ? 1 : -1), 0, SCALE.length - 1) : n.step;
        const soft = lerp(0.03, 0.048, clamp(s.share * 2, 0, 1)) * (inPhrase === 0 ? 1.15 : 1);
        if (Math.random() < 0.88) pluck(SCALE[at] + (s.dusk > 0.5 ? 0 : 12), pluckAt, soft, Math.sin(clock * 0.7) * 0.35);
        // More of the wall green, and the tune finds a lower second voice.
        if (inPhrase === 0 && s.share > 0.3) pluck(SCALE[at] - 12, pluckAt + 0.02, soft * 0.7, -0.2);
        pluckAt += n.long;
        inPhrase += 1;
        if (inPhrase >= phrase.length) { inPhrase = 0; said -= 1; pluckAt += said > 0 ? 1.5 + Math.random() * 1.5 : 5 + Math.random() * 5; }
      }
      if (s.rain > 0.75 && now > thunderAt) { if (thunderAt > 0) thunder(now + 0.05); thunderAt = now + 11 + Math.random() * 9; }
      if (s.rain < 0.1) thunderAt = 0;
      if (s.dusk > 0.55 && now > owlAt) { owl(now + 0.6); owlAt = now + 10 + Math.random() * 9; }
      // Swallows, high and quick, while the light is gold.
      if (s.t > 0.76 && s.t < 0.92 && s.rain < 0.3 && Math.random() < dt * 0.5) {
        const pan = Math.random() * 1.6 - 0.8;
        for (let i = 0; i < 5; i += 1) tone('sine', 5200 - i * 260, 4300 + (i % 2) * 900, now + 0.02 + i * 0.07, 0.055, 0.012, 0.6, pan, 0.008);
      }
      if (birdAt < now - 6) birdAt = now + 0.5;
      if (now > birdAt) {
        const lively = (1 - s.rain) * day * lerp(1.3, 0.55, clamp(s.t * 3, 0, 1));
        if (Math.random() < lively) bird(now + 0.02);
        birdAt = now + 0.7 + Math.random() * lerp(6, 2, clamp(lively, 0, 1));
      }
      if (cricketAt < now - 1) cricketAt = now;
      while (s.dusk > 0.15 && cricketAt < now + 0.1) {
        for (let i = 0; i < 3; i += 1) tone('sine', 4350, 4300, cricketAt + i * 0.045, 0.035, 0.009 * s.dusk, 0.3, Math.sin(clock) * 0.7);
        cricketAt += 0.42 + Math.random() * 0.25;
      }
      if (patterAt < now - 1) patterAt = now;
      while (s.rain > 0.1 && patterAt < now + 0.1) {
        const f = 900 + Math.random() * 1600;
        tone('sine', f, f * 1.5, patterAt, 0.05, 0.018 * s.rain * Math.random(), 0.4, Math.random() * 2 - 1, 0.002);
        patterAt += 0.03 + Math.random() * 0.1;
      }
    },
    play(note, gain = 1, pan = 0) {
      const now = ctx.currentTime + 0.004;
      if (note === 'drip') {
        const f = 620 + Math.random() * 380;
        tone('sine', f, f * 2.1, now, 0.11, 0.09 * gain, 0.9, pan, 0.002);
        tone('sine', f * 1.6, f * 2.9, now + 0.05, 0.07, 0.035 * gain, 0.9, pan, 0.002);
      } else if (note === 'dew') {
        const n = SCALE[3 + Math.floor(Math.random() * 7)] + 12;
        tone('sine', pitch(n) * 0.92, pitch(n), now, 0.5, 0.09, 0.8, pan);
      } else if (note === 'bud') {
        tone('triangle', 240, 330, now, 0.14, 0.09, 0.4, pan);
        tone('triangle', 330, 440, now + 0.07, 0.16, 0.07, 0.4, pan);
      } else if (note === 'open') {
        pluck(SCALE[Math.floor(Math.random() * SCALE.length)] + 12, now + Math.random() * 0.1, 0.045 * gain, pan);
      } else if (note === 'reach') {
        [0, 4, 7, 12, 16, 19].forEach((n, i) => pluck(n, now + i * 0.11, 0.1, pan * 0.5));
        tone('sine', 300, 900, now, 0.3, 0.1, 0.9, pan, 0.01);
      } else if (note === 'shelter') {
        [-5, 0, 4, 9, 12].forEach((n, i) => pluck(n, now + i * 0.17, 0.1));
      } else if (note === 'meet') {
        [7, 4, 9].forEach((n, i) => pluck(n, now + i * 0.16, 0.09));
      } else if (note === 'find') {
        [12, 19, 16, 24].forEach((n, i) => pluck(n, now + i * 0.12, 0.07));
      } else if (note === 'raise') {
        [0, 4, 7].forEach((n, i) => tone('triangle', pitch(n) * 0.97, pitch(n), now + i * 0.09, 0.5, 0.06, 0.6, pan, 0.03));
      } else if (note === 'gather') {
        [16, 21].forEach((n, i) => pluck(n, now + i * 0.07, 0.07 * gain, pan));
      } else if (note === 'spore') {
        tone('sine', 420, 1250, now, 0.42, 0.075, 0.9, pan, 0.03);
        pluck(14, now + 0.05, 0.06, pan);
      } else if (note === 'land') {
        tone('sine', 190, 120, now, 0.22, 0.12 * gain, 0.4, pan, 0.004);
        [4, 9, 16].forEach((n, i) => pluck(n, now + 0.05 + i * 0.09, 0.055 * gain, pan));
      } else if (note === 'line') {
        [-12, -5, 0, 4, 11].forEach((n, i) => pluck(n, now + i * 0.13, 0.09, pan));
      } else if (note === 'guest') {
        [0, 4, 9, 7, 12, 16].forEach((n, i) => pluck(n, now + i * 0.15, 0.09, pan));
      } else if (note === 'aim') {
        [7, 12, 16, 19, 24].forEach((n, i) => pluck(n, now + 0.15 + i * 0.1, 0.085));
      } else if (note === 'wren') {
        // A loud, quick song for so small a bird: runs, then a trill.
        for (let i = 0; i < 20; i += 1) {
          const trill = i > 7 && i < 15;
          const f = trill ? 4300 + (i % 2) * 520 : 3000 + ((i * 7) % 5) * 430;
          tone('sine', f, f * (trill ? 0.96 : 1.16), now + i * 0.068, 0.06, 0.03 * gain, 0.8, pan, 0.008);
        }
      } else if (note === 'toad') {
        for (let i = 0; i < 9; i += 1) tone('triangle', 330 + (i % 2) * 14, 300, now + i * 0.055, 0.06, 0.05 * gain, 0.5, pan, 0.008);
      } else if (note === 'none') {
        tone('triangle', 200, 170, now, 0.16, 0.06, 0.2);
      } else if (note === 'start') {
        [0, 7, 12].forEach((n, i) => pluck(n, now + 0.1 + i * 0.22, 0.09));
      } else {
        [12, 9, 7, 4, 0, -5].forEach((n, i) => pluck(n, now + i * 0.32, 0.1));
      }
    },
  };
}
