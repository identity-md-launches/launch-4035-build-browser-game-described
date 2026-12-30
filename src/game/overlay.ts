// What the game draws over the view: the arc of the day, the five aims, and small
// signs for the drips, the hollows, the snail and what is being tended. All of it is placed from
// kit.hud.layout(), so it keeps clear of the kit's own pieces on every screen.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import type { Aim } from './guide';
import { clamp } from './util';

export type SignKind = 'drip' | 'snail' | 'hollow' | 'stalk' | 'flower' | 'green';
export interface Sign { kind: SignKind; at: THREE.Vector3; strong: boolean }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  signs: Sign[];
  aims: Aim[];
  /** 0 to 1 through the day, and when the showers fall. */
  t: number;
  showers: ReadonlyArray<{ from: number; to: number }>;
  /** Where a ring that fills is drawn, or null. */
  ring: { at: THREE.Vector3; fill: number } | null;
  time: number;
  calm: boolean;
}

const seen = new THREE.Vector3();
const STEPS: number[][] = [[0, 0], [0, 46], [46, 0], [-46, 0], [0, -46], [92, 0], [-92, 0]];

export function clearOverlay(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

const FACE = "'Rubik', ui-sans-serif, system-ui, sans-serif";
const LIME = '#d8f08a';
const PALE = 'rgba(236, 240, 220, 0.9)';
const DARK = 'rgba(14, 24, 12, 0.72)';
const PAD = 12;

function slab(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

const count = (a: Aim): string => (a.unit === '%' ? `${a.have}%` : `${a.have} of ${a.goal}`);

/** One aim as a small round: its picture, a ring that fills as it is met, and a tick once it is. */
function drawAim(ctx: CanvasRenderingContext2D, a: Aim, x: number, y: number, r: number, calm: boolean): void {
  const fresh = clamp(1 - a.since / 1.4, 0, 1);
  const size = r * (1 + (calm ? 0 : Math.sin(fresh * Math.PI) * 0.22));
  ctx.fillStyle = a.done ? LIME : DARK;
  ctx.beginPath(); ctx.arc(x, y, size, 0, 7); ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(236, 240, 220, 0.35)';
  ctx.beginPath(); ctx.arc(x, y, size, 0, 7); ctx.stroke();
  if (a.done) {
    ctx.strokeStyle = '#1d2a12';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - r * 0.42, y + r * 0.04); ctx.lineTo(x - r * 0.08, y + r * 0.38); ctx.lineTo(x + r * 0.46, y - r * 0.32); ctx.stroke();
    if (fresh > 0 && !calm) { ctx.strokeStyle = `rgba(216, 240, 138, ${fresh.toFixed(2)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + (1 - fresh) * 22, 0, 7); ctx.stroke(); }
    return;
  }
  if (a.have > 0) {
    ctx.strokeStyle = LIME;
    ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(x, y, size, -Math.PI / 2, -Math.PI / 2 + (a.have / a.goal) * Math.PI * 2); ctx.stroke();
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 17, size / 17);
  drawPicture(ctx, a.kind);
  ctx.restore();
}

/** How wide the list of aims is, with room for its largest figures so that it never shifts. */
function listWidth(ctx: CanvasRenderingContext2D, aims: Aim[]): number {
  ctx.font = `500 14px ${FACE}`;
  let words = 0;
  let figures = 0;
  for (const a of aims) {
    words = Math.max(words, ctx.measureText(a.label).width);
    figures = Math.max(figures, ctx.measureText(a.unit === '%' ? '100%' : `${a.goal} of ${a.goal}`).width);
  }
  return Math.ceil(PAD + 30 + words + 16 + figures + PAD);
}

/** The aims. In a wide view, a list with words at the right. On a phone, a row of rounds, and the words of whichever last changed. */
function drawAims(ctx: CanvasRenderingContext2D, layout: HudLayout, s: OverlayState, under: number): { bottom: number; left: number } {
  const { free, shape } = layout;
  ctx.textBaseline = 'middle';
  if (shape === 'wide') {
    const row = 28;
    const pad = PAD;
    const w = listWidth(ctx, s.aims);
    const h = row * s.aims.length + pad * 2 - 6;
    const x = layout.width - layout.inset.right - 20 - w;
    // Beside the pause button's corner: under it when the touch controls are up.
    const y = Math.max(layout.inset.top + 16, layout.pause ? layout.pause.bottom + 12 : 0);
    ctx.fillStyle = DARK;
    slab(ctx, x, y, w, h, 14);
    s.aims.forEach((a, i) => {
      const cy = y + pad - 3 + row * (i + 0.5);
      drawAim(ctx, a, x + pad + 10, cy, 10, s.calm);
      ctx.fillStyle = a.done ? LIME : '#f4f1e2';
      ctx.textAlign = 'left';
      ctx.fillText(a.label, x + pad + 30, cy + 1);
      ctx.textAlign = 'right';
      ctx.fillText(count(a), x + w - pad, cy + 1);
    });
    return { bottom: y + h, left: x };
  }
  const gap = 32;
  const y = under + 18;
  const cx = (free.left + free.right) / 2;
  s.aims.forEach((a, i) => drawAim(ctx, a, cx + (i - 2) * gap, y, 12, s.calm));
  let latest: Aim | null = null;
  for (const a of s.aims) if (a.since < 4 && (!latest || a.since < latest.since)) latest = a;
  let bottom = y + 16;
  if (latest) {
    ctx.font = `500 13px ${FACE}`;
    const text = latest.done ? `${latest.label}: done` : `${latest.short}: ${count(latest)}`;
    const w = ctx.measureText(text).width + 20;
    ctx.fillStyle = DARK;
    slab(ctx, cx - w / 2, bottom + 4, w, 24, 12);
    ctx.fillStyle = latest.done ? LIME : '#f4f1e2';
    ctx.textAlign = 'center';
    ctx.fillText(text, cx, bottom + 17);
    bottom += 28;
  }
  return { bottom, left: free.right };
}

function drawDay(ctx: CanvasRenderingContext2D, layout: HudLayout, s: OverlayState): number {
  const { free, shape } = layout;
  // A wide view has room in the top row, between the objective and the right edge. A phone does not.
  const wide = shape === 'wide';
  const span = wide ? Math.min(260, layout.width * 0.24) : Math.min(200, (free.right - free.left) * 0.5);
  const cx = wide ? Math.min(layout.width / 2, layout.width - layout.inset.right - 20 - listWidth(ctx, s.aims) - 24 - span / 2) : (free.left + free.right) / 2;
  const rise = wide ? 20 : 11;
  let y = (wide ? layout.inset.top + 18 : free.top + 10) + rise + 6;
  const hit = layout.objective;
  if (wide && hit && hit.right > cx - span / 2 - 16) y = Math.max(y, hit.bottom + 14 + rise);
  const point = (k: number): [number, number] => [cx - span / 2 + k * span, y - Math.sin(Math.PI * k) * rise];
  const line = (from: number, to: number, colour: string, width: number) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let i = 0; i <= 24; i += 1) { const [px, py] = point(from + ((to - from) * i) / 24); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.stroke();
  };
  ctx.lineCap = 'round';
  line(0, 1, 'rgba(12, 20, 10, 0.45)', 6);
  line(0, 1, 'rgba(244, 240, 220, 0.55)', 2);
  for (const shower of s.showers) line(shower.from, shower.to, 'rgba(150, 205, 240, 0.95)', 4);
  if (s.t > 0.004) line(0, s.t, 'rgba(255, 224, 150, 0.95)', 2);
  const [sx, sy] = point(clamp(s.t, 0, 1));
  ctx.fillStyle = 'rgba(12, 20, 10, 0.55)';
  ctx.beginPath(); ctx.arc(sx, sy, 8.5, 0, 7); ctx.fill();
  ctx.fillStyle = s.t > 0.9 ? '#ffb27a' : '#ffe39a';
  ctx.beginPath(); ctx.arc(sx, sy, 6, 0, 7); ctx.fill();
  return y + 10;
}

/** The small pictures, each drawn round its middle, about 9 either way. */
function drawPicture(ctx: CanvasRenderingContext2D, kind: SignKind): void {
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (kind === 'drip') {
    ctx.fillStyle = '#a9dcf5';
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.bezierCurveTo(2, -4, 6, -1, 6, 3);
    ctx.arc(0, 3, 6, 0, Math.PI);
    ctx.bezierCurveTo(-6, -1, -2, -4, 0, -9);
    ctx.fill();
  } else if (kind === 'snail') {
    ctx.strokeStyle = '#f0c98c';
    ctx.beginPath();
    for (let i = 0; i <= 30; i += 1) {
      const a = i * 0.36;
      const r = 6.5 * (1 - i / 34);
      const px = -1 + Math.cos(a) * r; const py = -1 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.moveTo(-8, 7); ctx.lineTo(7, 7); ctx.lineTo(9, 2);
    ctx.stroke();
  } else if (kind === 'hollow') {
    // A round doorway with a nest in it.
    ctx.strokeStyle = '#e8d6a6';
    ctx.beginPath(); ctx.moveTo(-8, 7); ctx.lineTo(-8, 0); ctx.arc(0, 0, 8, Math.PI, 0); ctx.lineTo(8, 7); ctx.stroke();
    ctx.fillStyle = '#c3dc6e';
    ctx.beginPath(); ctx.arc(0, 2, 5.4, 0, Math.PI); ctx.fill();
  } else if (kind === 'stalk') {
    ctx.strokeStyle = '#d98a52';
    ctx.beginPath(); ctx.moveTo(-1, 8); ctx.quadraticCurveTo(-2, 0, -5, -4); ctx.moveTo(1, 8); ctx.quadraticCurveTo(2, 0, 4, -6); ctx.stroke();
    ctx.fillStyle = '#ffd27a';
    ctx.beginPath(); ctx.arc(-5.4, -5, 2.8, 0, 7); ctx.arc(4.4, -7, 2.8, 0, 7); ctx.fill();
  } else if (kind === 'flower') {
    ctx.fillStyle = '#f6c6dc';
    for (let i = 0; i < 5; i += 1) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; ctx.beginPath(); ctx.arc(Math.cos(a) * 5, Math.sin(a) * 5, 3.7, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#f2b632';
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, 7); ctx.fill();
  } else {
    // A cushion of moss on a stone.
    ctx.fillStyle = '#a9b0a0';
    ctx.fillRect(-9, 4, 18, 4);
    ctx.fillStyle = '#a7cf55';
    ctx.beginPath(); ctx.arc(-4, 2, 4.4, Math.PI, 0); ctx.arc(3.6, 2, 5.2, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillRect(-8, 1.6, 16.8, 2.4);
  }
}

function drawSign(ctx: CanvasRenderingContext2D, kind: SignKind, x: number, y: number, strong: boolean, turn: number | null): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = DARK;
  ctx.strokeStyle = strong ? LIME : 'rgba(236, 240, 220, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, 7); ctx.fill(); ctx.stroke();
  if (turn !== null) {
    ctx.save();
    ctx.rotate(turn);
    ctx.fillStyle = strong ? LIME : PALE;
    ctx.beginPath(); ctx.moveTo(25, 0); ctx.lineTo(18, -6); ctx.lineTo(18, 6); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  drawPicture(ctx, kind);
  ctx.restore();
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const free = layout.free;
  if (free.bottom - free.top < 60 || free.right - free.left < 80) return;
  const day = drawDay(ctx, layout, s);
  const aims = drawAims(ctx, layout, s, day);
  const wide = layout.shape === 'wide';
  const under = wide ? day : aims.bottom;

  const gap = 32;
  const left = free.left + gap;
  const right = free.right - gap;
  const upper = Math.max(free.top, under) + gap;
  const lower = free.bottom - gap;
  if (right <= left || lower <= upper) return;
  const taken: number[] = [];
  for (const sign of s.signs) {
    seen.copy(sign.at).project(s.camera);
    const behind = seen.z > 1;
    let x = w / 2 + seen.x * (w / 2) * (behind ? -1 : 1);
    let y = h / 2 - seen.y * (h / 2) * (behind ? -1 : 1);
    const inside = !behind && x > left && x < right && y > upper && y < lower;
    let turn: number | null = null;
    if (!inside) {
      const tx = x;
      const ty = y;
      x = behind ? (x > w / 2 ? right : left) : clamp(x, left, right);
      y = clamp(y, upper, lower);
      turn = Math.atan2(ty - y, tx - x);
    } else if (!s.calm && sign.strong) {
      y += Math.sin(s.time * 2.4) * 3;
    }
    // The list of aims keeps its corner to itself.
    if (wide && x > aims.left - 26 && y < aims.bottom + 26) { y = aims.bottom + 26; if (turn === null) turn = Math.atan2(h / 2 - seen.y * (h / 2) - y, 0.001); }
    // Two signs never share a place: the later one steps aside, or waits if there is nowhere to go.
    let room = false;
    for (const [ox, oy] of STEPS) {
      const px = x + ox;
      const py = y + oy;
      if (ox !== 0 || oy !== 0) { if (px < left || px > right || py < upper || py > lower) continue; }
      if (wide && px > aims.left - 26 && py < aims.bottom + 25) continue;
      let clear = true;
      for (let i = 0; i < taken.length; i += 2) if (Math.hypot(taken[i] - px, taken[i + 1] - py) < 44) clear = false;
      if (clear) { x = px; y = py; room = true; break; }
    }
    if (!room) continue;
    taken.push(x, y);
    drawSign(ctx, sign.kind, x, y, sign.strong, turn);
  }

  if (s.ring) {
    seen.copy(s.ring.at).project(s.camera);
    const x = clamp(w / 2 + seen.x * (w / 2), left, right);
    const y = clamp(h / 2 - seen.y * (h / 2), upper, lower);
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(14, 24, 12, 0.6)';
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#d8f08a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, 34, -Math.PI / 2, -Math.PI / 2 + clamp(s.ring.fill, 0.01, 1) * Math.PI * 2); ctx.stroke();
  }
}
