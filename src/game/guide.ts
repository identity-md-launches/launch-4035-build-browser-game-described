// What the player is told: the five aims of the day, the line that says what to
// do next, and the short notices, which wait for one another.
import type { Kit } from '../platform/kit/types';

export type AimKind = 'drip' | 'flower' | 'hollow' | 'snail' | 'green';

export interface Aim {
  kind: AimKind;
  /** The aim, in the words the overlay shows. */
  label: string;
  /** The same with its count, as short as it can be: "Drips". */
  short: string;
  goal: number;
  have: number;
  done: boolean;
  /** Shown after the count. */
  unit: string;
  /** Seconds since the count last changed, for the overlay to show it. */
  since: number;
}

export interface AimCounts { drips: number; flowers: number; guests: number; shelters: number; green: number }

export const GOALS: AimCounts = { drips: 5, flowers: 200, guests: 3, shelters: 2, green: 60 };

export class Aims {
  readonly list: Aim[] = [
    { kind: 'drip', label: `Drink at ${GOALS.drips} drips`, short: 'Drips', goal: GOALS.drips, have: 0, done: false, unit: '', since: 99 },
    { kind: 'flower', label: `Open ${GOALS.flowers} flowers`, short: 'Flowers', goal: GOALS.flowers, have: 0, done: false, unit: '', since: 99 },
    { kind: 'hollow', label: 'Give a home to three guests', short: 'Guests', goal: GOALS.guests, have: 0, done: false, unit: '', since: 99 },
    { kind: 'snail', label: 'Shelter the snail twice', short: 'Shelters', goal: GOALS.shelters, have: 0, done: false, unit: '', since: 99 },
    { kind: 'green', label: `Turn ${GOALS.green}% of the wall green`, short: 'Green', goal: GOALS.green, have: 0, done: false, unit: '%', since: 99 },
  ];

  reset(): void { for (const a of this.list) { a.have = 0; a.done = false; a.since = 99; } }
  get met(): number { return this.list.filter((a) => a.done).length; }

  /** Returns the aim met in this step, if one was. An aim once met stays met. */
  update(dt: number, now: AimCounts): Aim | null {
    let reached: Aim | null = null;
    const counts = [now.drips, now.flowers, now.guests, now.shelters, now.green];
    this.list.forEach((a, i) => {
      a.since += dt;
      const have = Math.min(a.goal, Math.floor(counts[i]));
      // Flowers and green creep up all day, so only their round numbers are worth showing.
      const step = a.goal > 20 ? a.goal / 5 : 1;
      if (Math.floor(have / step) > Math.floor(a.have / step)) a.since = 0;
      a.have = Math.max(a.have, have);
      if (!a.done && a.have >= a.goal) { a.done = true; a.since = 0; reached = a; }
    });
    return reached;
  }
}

/** Notices, one after another, so that none is wiped out before it can be read. */
export class Voice {
  private readonly queue: Array<{ text: string; long: number }> = [];
  private left = 0;

  constructor(private readonly kit: Kit) {}

  clear(): void { this.queue.length = 0; this.left = 0; }

  /** Say something. `now` puts it ahead of whatever is waiting. */
  say(text: string, long = 5, now = false): void {
    if (this.queue.some((q) => q.text === text)) return;
    if (now) this.queue.unshift({ text, long }); else this.queue.push({ text, long });
    if (this.queue.length > 3) this.queue.length = 3;
    if (now) this.left = Math.min(this.left, 1.2);
  }

  update(dt: number): void {
    // With something waiting, a notice still stays long enough to read.
    this.left -= this.queue.length > 0 ? dt * 1.35 : dt;
    if (this.left > 0) return;
    const next = this.queue.shift();
    if (!next) return;
    this.left = next.long;
    this.kit.hud.say(next.text, next.long);
  }
}

/** The names of the buttons, for the device in use. */
export interface Keys { bloom: string; tend: string; spores: string }

export const keysFor = (device: 'keyboard' | 'touch' | 'gamepad'): Keys =>
  device === 'touch' ? { bloom: 'Bloom', tend: 'Tend', spores: 'Spores' }
    : device === 'gamepad' ? { bloom: 'right trigger', tend: 'X', spores: 'left trigger' }
      : { bloom: 'F', tend: 'E', spores: 'G' };

/** What the line at the top left needs to know. */
export interface Now {
  t: number;
  raining: boolean;
  travelled: number;
  drips: number;
  raised: number;
  gathered: number;
  held: number;
  sown: number;
  budded: number;
  snail: 'unmet' | 'close' | 'fine' | 'wants';
  /** A hollow close by that is not lined. */
  atHollow: boolean;
  /** Buds still to be set by the bee's hollow, or 0 when there are enough. */
  beeWants: number;
  toadWaits: boolean;
  /** Old things in the wall not found yet. */
  hidden: number;
  aims: Aim[];
}

export type Hint = 'drip' | 'hollow' | 'snail' | 'stalk' | 'none';

/** The first morning is learnt in this order. A lesson is over when it is done, or after a while whether it is or not. */
interface Lesson { done(n: Now): boolean; text(k: Keys): string; hint: Hint; long: number }
const LESSONS: Lesson[] = [
  { done: (n) => n.travelled > 2.4, text: () => 'Creep over the stone', hint: 'none', long: 40 },
  { done: (n) => n.drips > 0, text: () => 'Creep to the drip and drink', hint: 'drip', long: 60 },
  { done: (n) => n.raised > 0, text: (k) => `Hold ${k.tend} on moss to raise spores`, hint: 'none', long: 45 },
  { done: (n) => n.gathered > 0, text: () => 'Creep over the stalks to gather', hint: 'stalk', long: 35 },
  { done: (n) => n.sown > 0, text: (k) => `Press ${k.spores} to send out a spore`, hint: 'none', long: 40 },
  { done: (n) => n.budded > 0, text: (k) => `Press ${k.bloom} to set buds for the rain`, hint: 'none', long: 40 },
];

export class Guide {
  private lesson = 0;
  private spent = 0;
  /** What the overlay should point to first. */
  hint: Hint = 'none';

  reset(): void { this.lesson = 0; this.spent = 0; this.hint = 'none'; }
  get learning(): boolean { return this.lesson < LESSONS.length; }

  line(dt: number, n: Now, k: Keys): string {
    while (this.lesson < LESSONS.length && (LESSONS[this.lesson].done(n) || this.spent > LESSONS[this.lesson].long)) { this.lesson += 1; this.spent = 0; }
    if (n.snail === 'wants') { this.hint = 'snail'; return `Shelter the snail: hold ${k.tend}`; }
    if (this.lesson < LESSONS.length) {
      this.spent += dt;
      this.hint = LESSONS[this.lesson].hint;
      return LESSONS[this.lesson].text(k);
    }
    this.hint = 'none';
    if (n.atHollow) return `Hold ${k.tend} here to line the hollow`;
    if (n.raining) return `Rain. Press ${k.bloom} and buds open at once`;
    // The snail is met before it needs anything, if the way leads past it.
    if (n.snail === 'close') { this.hint = 'snail'; return 'Creep to the snail and say hello'; }
    const open = (kind: AimKind): boolean => n.aims.some((a) => a.kind === kind && !a.done);
    if (n.beeWants > 0) { this.hint = 'hollow'; return 'Set buds by the hollow for the bee'; }
    if (open('hollow') && !n.toadWaits) { this.hint = 'hollow'; return 'Find a hollow and line it for a guest'; }
    if (open('drip')) { this.hint = 'drip'; return 'Creep to a drip and drink'; }
    if (n.snail === 'unmet') { this.hint = 'snail'; return 'Find the snail'; }
    if (open('green')) { if (n.held > 0) return `Press ${k.spores} to green more stone`; this.hint = 'stalk'; return `Raise spores with ${k.tend} and spread the green`; }
    if (open('flower')) return `Set buds with ${k.bloom} where moss is bare`;
    if (open('snail')) return 'Keep the snail near until it needs you';
    if (open('hollow')) return 'The toad comes with the afternoon rain';
    if (n.hidden > 0) return `Every aim is met. ${n.hidden} old ${n.hidden === 1 ? 'thing' : 'things'} to find`;
    return 'Every aim is met. Wander until dusk';
  }
}
