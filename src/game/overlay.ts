// What the game draws over the view: the arc of the day, and small signs for
// the drips, the snail and what is being tended. All of it is placed from
// kit.hud.layout(), so it keeps clear of the kit's own pieces on every screen.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { clamp } from './util';

export type SignKind = 'drip' | 'snail';
export interface Sign { kind: SignKind; at: THREE.Vector3; strong: boolean }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  signs: Sign[];
  /** 0 to 1 through the day, and when the showers fall. */
  t: number;
  showers: ReadonlyArray<{ from: number; to: number }>;
  /** Where a ring that fills is drawn, or null. */
  ring: { at: THREE.Vector3; fill: number } | null;
  time: number;
  calm: boolean;
}

const seen = new THREE.Vector3();

export function clearOverlay(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

function drawDay(ctx: CanvasRenderingContext2D, layout: HudLayout, s: OverlayState): number {
  const { free, shape } = layout;
  // A wide view has room in the top row, between the objective and the right edge. A phone does not.
  const wide = shape === 'wide';
  const span = wide ? Math.min(260, layout.width * 0.24) : Math.min(200, (free.right - free.left) * 0.5);
  const cx = wide ? layout.width / 2 : (free.left + free.right) / 2;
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

function drawSign(ctx: CanvasRenderingContext2D, kind: SignKind, x: number, y: number, strong: boolean, turn: number | null): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(14, 24, 12, 0.72)';
  ctx.strokeStyle = strong ? '#d8f08a' : 'rgba(236, 240, 220, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, 7); ctx.fill(); ctx.stroke();
  if (turn !== null) {
    ctx.save();
    ctx.rotate(turn);
    ctx.fillStyle = strong ? '#d8f08a' : 'rgba(236, 240, 220, 0.9)';
    ctx.beginPath(); ctx.moveTo(25, 0); ctx.lineTo(18, -6); ctx.lineTo(18, 6); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  if (kind === 'drip') {
    ctx.fillStyle = '#a9dcf5';
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.bezierCurveTo(2, -4, 6, -1, 6, 3);
    ctx.arc(0, 3, 6, 0, Math.PI);
    ctx.bezierCurveTo(-6, -1, -2, -4, 0, -9);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#f0c98c';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 30; i += 1) {
      const a = i * 0.36;
      const r = 6.5 * (1 - i / 34);
      const px = -1 + Math.cos(a) * r; const py = -1 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.moveTo(-8, 7); ctx.lineTo(7, 7); ctx.lineTo(9, 2);
    ctx.stroke();
  }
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
  const under = drawDay(ctx, layout, s);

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
    // Two signs never share a place: the later one steps down.
    for (let i = 0; i < taken.length; i += 2) {
      if (Math.hypot(taken[i] - x, taken[i + 1] - y) < 44) y = taken[i + 1] + (taken[i + 1] + 46 < lower ? 46 : -46);
    }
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
