// Every texture in the game is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, makeRng, Noise } from './util';

function paint(kit: Kit, size: number, pixel: (x: number, y: number, out: number[]) => void, colour: boolean): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const image = ctx.createImageData(size, size);
    const out = [0, 0, 0, 255];
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        out[3] = 255;
        pixel(x, y, out);
        const i = (y * size + x) * 4;
        for (let c = 0; c < 4; c += 1) image.data[i + c] = clamp(out[c], 0, 255);
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Turns a tiling height field into a normal map. */
function reliefOf(kit: Kit, size: number, height: Float32Array, strength: number): THREE.CanvasTexture {
  return paint(kit, size, (x, y, out) => {
    const l = height[y * size + ((x + size - 1) % size)];
    const r = height[y * size + ((x + 1) % size)];
    const u = height[((y + size - 1) % size) * size + x];
    const d = height[((y + 1) % size) * size + x];
    const nx = (l - r) * strength;
    const ny = (d - u) * strength;
    const len = Math.hypot(nx, ny, 1);
    out[0] = (nx / len) * 127 + 128;
    out[1] = (ny / len) * 127 + 128;
    out[2] = (1 / len) * 127 + 128;
  }, false);
}

export interface Surface { map: THREE.CanvasTexture; normal: THREE.CanvasTexture }

/** Weathered stone: grain, pits, and pale crusts of lichen. */
export function stoneSurface(kit: Kit, seed: number): Surface {
  const size = 512;
  const big = new Noise(size, 4, 6, seed);
  const fine = new Noise(size, 48, 3, seed + 1);
  const crust = new Noise(size, 9, 5, seed + 2);
  const height = new Float32Array(size * size);
  const lichen = new Float32Array(size * size);
  for (let i = 0; i < height.length; i += 1) {
    const pit = Math.max(0, 0.2 - fine.data[i]) * 1.5;
    lichen[i] = clamp((crust.data[i] - 0.66) * 14, 0, 1) * (0.55 + fine.data[i] * 0.6);
    height[i] = big.data[i] * 1.6 + fine.data[i] * 0.22 - pit + lichen[i] * 0.16;
  }
  const map = paint(kit, size, (x, y, out) => {
    const i = y * size + x;
    const tone = 142 + big.data[i] * 76 + (fine.data[i] - 0.5) * 40 - Math.max(0, 0.2 - fine.data[i]) * 170;
    const k = lichen[i];
    out[0] = tone * (1 - k) + 222 * k;
    out[1] = tone * 0.985 * (1 - k) + 224 * k;
    out[2] = tone * 0.95 * (1 - k) + 190 * k;
  }, true);
  return { map, normal: reliefOf(kit, size, height, 5.5) };
}

/** Bare soil and short turf, for the ground around the wall. */
export function groundSurface(kit: Kit, seed: number): Surface {
  const size = 512;
  const a = new Noise(size, 6, 6, seed);
  const b = new Noise(size, 64, 2, seed + 1);
  const map = paint(kit, size, (x, y, out) => {
    const i = y * size + x;
    const turf = clamp((a.data[i] - 0.04) * 3, 0, 1);
    const g = 0.6 + b.data[i] * 0.7;
    out[0] = (116 * (1 - turf) + 104 * turf) * g;
    out[1] = (96 * (1 - turf) + 136 * turf) * g;
    out[2] = (66 * (1 - turf) + 52 * turf) * g;
  }, true);
  const h = new Float32Array(size * size);
  for (let i = 0; i < h.length; i += 1) h[i] = a.data[i] + b.data[i] * 0.6;
  return { map, normal: reliefOf(kit, size, h, 4) };
}

/** Bark, for trunks, roots and twigs. */
export function barkSurface(kit: Kit, seed: number): Surface {
  const size = 256;
  const n = new Noise(size, 8, 5, seed);
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) h[y * size + x] = Math.abs(Math.sin((x / size) * Math.PI * 12 + n.at(x / size, y / size / 3) * 6)) * 0.8 + n.data[y * size + x] * 0.6;
  }
  const map = paint(kit, size, (x, y, out) => {
    const k = 0.35 + h[y * size + x] * 0.62;
    out[0] = 146 * k; out[1] = 122 * k; out[2] = 98 * k;
  }, true);
  return { map, normal: reliefOf(kit, size, h, 3) };
}

/** Pale speckle that multiplies whatever colour a leaf, petal or shell has. */
export function speckle(kit: Kit, seed: number): THREE.CanvasTexture {
  const n = new Noise(128, 16, 3, seed);
  return paint(kit, 128, (x, y, out) => {
    const k = 205 + n.data[y * 128 + x] * 50;
    out[0] = k; out[1] = k; out[2] = k;
  }, true);
}

/** Grey noise that the moss shader uses to break up its edges. */
export function grain(kit: Kit, seed: number): THREE.CanvasTexture {
  const a = new Noise(256, 8, 5, seed);
  const b = new Noise(256, 40, 2, seed + 5);
  return paint(kit, 256, (x, y, out) => {
    const i = y * 256 + x;
    out[0] = a.data[i] * 255; out[1] = b.data[i] * 255; out[2] = 0;
  }, false);
}

/** A clear bead of water: seen through in the middle, bright at the rim and where the sky catches it. */
export function waterBead(kit: Kit, seed: number): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({ color: 0xbfe0ee, map: speckle(kit, seed), roughness: 0.02, transparent: true, envMapIntensity: 1.7, depthWrite: false });
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      float rim = pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 2.2 );
      float shine = max( max( reflectedLight.directSpecular.r, reflectedLight.indirectSpecular.r * 0.6 ), 0.0 );
      shine += pow( max( dot( normal, normalize( vec3( -0.35, 0.62, 0.7 ) ) ), 0.0 ), 46.0 ) * 1.1;
      outgoingLight = mix( diffuseColor.rgb * 0.55, vec3( 0.85, 0.95, 1.0 ), rim * 0.8 ) * ( 0.25 + 0.75 * clamp( reflectedLight.indirectDiffuse.g * 3.0 + reflectedLight.directDiffuse.g, 0.0, 1.0 ) ) + shine;
      diffuseColor.a = clamp( 0.3 + rim * 0.65 + shine, 0.0, 1.0 );
      #include <opaque_fragment>`);
  };
  return material;
}

/** A soft round glow. */
export function glow(kit: Kit): THREE.CanvasTexture {
  const texture = paint(kit, 64, (x, y, out) => {
    const d = Math.hypot(x - 31.5, y - 31.5) / 31.5;
    out[0] = 255; out[1] = 255; out[2] = 255;
    out[3] = Math.pow(clamp(1 - d, 0, 1), 1.8) * 255;
  }, true);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/** A shaft of light: soft at its sides, strongest in the upper middle, gone at both ends. */
export function shaft(kit: Kit): THREE.CanvasTexture {
  const texture = paint(kit, 64, (x, y, out) => {
    const side = Math.sin((Math.PI * (x + 0.5)) / 64);
    const along = Math.pow(Math.sin((Math.PI * (y + 0.5)) / 64), 1.3);
    out[0] = 255; out[1] = 255; out[2] = 255;
    out[3] = side * side * along * (0.94 + 0.06 * Math.sin(x * 0.35)) * 255;
  }, true);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/** A spray of leaves on a clear ground, for tree crowns and ivy. */
export function leafSpray(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  const rand = makeRng(seed);
  if (ctx) {
    for (let i = 0; i < 46; i += 1) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * size * 0.38;
      const tone = 0.62 + rand() * 0.5;
      ctx.save();
      ctx.translate(size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r);
      ctx.rotate(rand() * Math.PI * 2);
      ctx.fillStyle = `rgb(${Math.floor(104 * tone)}, ${Math.floor(138 * tone)}, ${Math.floor(52 * tone)})`;
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.quadraticCurveTo(13, -4, 0, 20);
      ctx.quadraticCurveTo(-13, -4, 0, -20);
      ctx.fill();
      ctx.strokeStyle = 'rgba(210, 220, 140, 0.35)';
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.stroke();
      ctx.restore();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** One fern frond, stem at the bottom. */
export function fernFrond(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 512);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.strokeStyle = 'rgb(112, 120, 52)';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(64, 512); ctx.lineTo(64, 14); ctx.stroke();
    for (let i = 0; i < 27; i += 1) {
      const k = i / 27;
      const y = 480 - k * 462;
      const reach = 58 * Math.sin(Math.PI * Math.min(1, 0.16 + (1 - k) * 0.86)) + 4;
      for (const side of [-1, 1]) {
        const tone = 0.8 + ((i * 7) % 5) * 0.07;
        ctx.fillStyle = `rgb(${Math.floor(92 * tone)}, ${Math.floor(134 * tone)}, ${Math.floor(50 * tone)})`;
        ctx.beginPath();
        // Each leaflet narrows to its tip and stands clear of the next, so light shows between them.
        ctx.moveTo(64, y + 5);
        ctx.quadraticCurveTo(64 + side * reach * 0.55, y + 4, 64 + side * reach, y - 15);
        ctx.quadraticCurveTo(64 + side * reach * 0.45, y - 11, 64, y - 5);
        ctx.fill();
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
