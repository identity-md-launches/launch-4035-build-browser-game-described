// The day: where the sun is, what colour everything is, clouds, stars and fog.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { lerp, smooth } from './util';

interface Hour { t: number; zenith: THREE.Color; horizon: THREE.Color; sun: THREE.Color; power: number; above: THREE.Color; below: THREE.Color; fill: number }

const hour = (t: number, zenith: number, horizon: number, sun: number, power: number, above: number, below: number, fill: number): Hour => ({
  t, power, fill, zenith: new THREE.Color(zenith), horizon: new THREE.Color(horizon), sun: new THREE.Color(sun), above: new THREE.Color(above), below: new THREE.Color(below),
});

const HOURS: Hour[] = [
  hour(0.0, 0x3c63ac, 0xffb084, 0xffa868, 3.0, 0xa4b8e4, 0x70594a, 1.35),
  hour(0.12, 0x3f7fd0, 0xffd9a8, 0xffcb8e, 3.9, 0xb0cdf0, 0x786448, 1.35),
  hour(0.34, 0x2f7ad4, 0xb9def4, 0xfff0d2, 4.3, 0xbcd8f4, 0x7e7850, 1.4),
  hour(0.6, 0x3a80d0, 0xcbe4ee, 0xffeac6, 4.2, 0xbcd4ee, 0x80764c, 1.4),
  hour(0.8, 0x4a7ecc, 0xffd092, 0xffb65e, 4.2, 0xb8bcdc, 0x846644, 1.25),
  hour(0.92, 0x4452a0, 0xff9660, 0xff8644, 2.9, 0xa094cc, 0x664a3c, 1.15),
  hour(1.0, 0x1f2c66, 0xc06a92, 0xff7050, 0.8, 0x8490d0, 0x484256, 1.6),
];

const SKY_V = 'varying vec3 vDir; void main() { vDir = normalize( position ); vec4 p = projectionMatrix * mat4( mat3( viewMatrix ) ) * vec4( position, 1.0 ); gl_Position = p.xyww; }';
const SKY_F = `
varying vec3 vDir;
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunDir; uniform float uCloud; uniform float uTime; uniform float uStars; uniform float uBow; uniform float uMoon;
float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float noise( vec2 p ) { vec2 i = floor( p ); vec2 f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
float fbm( vec2 p ) { float s = 0.0; float a = 0.5; for ( int i = 0; i < 5; i ++ ) { s += a * noise( p ); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  vec3 d = normalize( vDir );
  float h = max( d.y, 0.0 );
  vec3 c = mix( uHorizon, uZenith, pow( smoothstep( 0.0, 0.75, h ), 0.62 ) );
  float s = max( dot( d, uSunDir ), 0.0 );
  c += uSun * ( pow( s, 6.0 ) * 0.22 + pow( s, 60.0 ) * 0.5 ) * ( 1.0 - uCloud * 0.8 );
  c += uSun * smoothstep( 0.9993, 0.9997, s ) * 9.0 * ( 1.0 - uCloud );
  vec2 q = d.xz / ( h + 0.16 ) * 1.1 + uTime * vec2( 0.006, 0.002 );
  float n = fbm( q );
  float k = smoothstep( mix( 0.56, 0.18, uCloud ), mix( 0.86, 0.62, uCloud ), n ) * smoothstep( 0.0, 0.14, h );
  vec3 lit = mix( uHorizon * 0.85 + uSun * 0.35, mix( uZenith, uHorizon, 0.55 ) * 0.8, clamp( uCloud * 0.85 + ( fbm( q + 0.35 ) - 0.4 ) * 0.9, 0.0, 1.0 ) );
  c = mix( c, lit, k * 0.9 );
  if ( uBow > 0.001 ) {
    float a = degrees( acos( clamp( dot( d, normalize( vec3( -uSunDir.x, -uSunDir.y * 0.55, -0.62 ) ) ), -1.0, 1.0 ) ) );
    float b = ( a - 38.0 ) / 4.5;
    if ( b > 0.0 && b < 1.0 ) {
      vec3 bow = clamp( abs( mod( ( 1.0 - b ) * 4.7 + vec3( 0.0, 4.0, 2.0 ), 6.0 ) - 3.0 ) - 1.0, 0.0, 1.0 );
      c += bow * sin( b * 3.14159 ) * uBow * 0.26 * smoothstep( 0.0, 0.1, h );
    }
  }
  if ( uStars > 0.001 ) {
    vec2 g = d.xz / ( h + 0.4 ) * 90.0;
    float r = hash( floor( g ) );
    c += vec3( 0.9, 0.95, 1.0 ) * step( 0.985, r ) * smoothstep( 0.34, 0.05, length( fract( g ) - 0.5 ) ) * uStars * ( 1.0 - k );
  }
  if ( uMoon > 0.001 ) {
    // A half moon, up over the meadow as the sun goes.
    vec3 m = normalize( vec3( 0.36, 0.215, -0.9 ) );
    float near = max( dot( d, m ), 0.0 );
    float disc = smoothstep( 0.99945, 0.99958, near );
    float shade = smoothstep( -0.01, 0.013, dot( d - m, normalize( vec3( -0.7, -0.35, 0.0 ) ) ) );
    c += vec3( 1.0, 0.95, 0.84 ) * ( disc * shade * 1.5 + pow( near, 260.0 ) * 0.16 ) * uMoon * ( 1.0 - k * 0.7 );
  }
  gl_FragColor = vec4( c, 1.0 );
}`;

export class Sky {
  readonly sun = new THREE.DirectionalLight(0xffffff, 3);
  readonly fill = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
  readonly fog = new THREE.FogExp2(0xffffff, 0.011);
  readonly direction = new THREE.Vector3(0, 1, 0);
  /** 0 by day, 1 once the light has gone. */
  dusk = 0;
  /** How bright the day is, 0 to 1. */
  light = 1;
  private readonly u = {
    uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uCloud: { value: 0 }, uTime: { value: 0 }, uStars: { value: 0 }, uBow: { value: 0 }, uMoon: { value: 0 },
  };
  private readonly grey = new THREE.Color(0x8d99a3);
  private readonly slate = new THREE.Color(0x5e6b78);

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false }));
    dome.frustumCulled = false;
    dome.renderOrder = -10;
    this.sun.castShadow = kit.quality !== 'low';
    const size = kit.quality === 'high' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(size, size);
    const cam = this.sun.shadow.camera;
    cam.left = -13; cam.right = 13; cam.top = 13; cam.bottom = -13; cam.near = 1; cam.far = 70;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.05;
    this.sun.shadow.radius = 3;
    scene.fog = this.fog;
    scene.add(dome, this.sun, this.sun.target, this.fill);
  }

  /** t is 0 at dawn and 1 at dusk; rain, cloud and bow are 0 to 1; focus is what the shadows are drawn around. */
  update(dt: number, t: number, cloud: number, bow: number, focus: THREE.Vector3): void {
    let i = 0;
    while (i < HOURS.length - 2 && HOURS[i + 1].t < t) i += 1;
    const a = HOURS[i];
    const b = HOURS[i + 1];
    const k = smooth(a.t, b.t, t);
    const u = this.u;
    u.uTime.value += dt;
    u.uZenith.value.lerpColors(a.zenith, b.zenith, k).lerp(this.slate, cloud * 0.72);
    u.uHorizon.value.lerpColors(a.horizon, b.horizon, k).lerp(this.grey, cloud * 0.66);
    u.uSun.value.lerpColors(a.sun, b.sun, k);
    u.uCloud.value = cloud;
    u.uBow.value = bow;
    this.dusk = smooth(0.84, 1, t);
    u.uStars.value = smooth(0.92, 1, t) * (1 - cloud);
    u.uMoon.value = smooth(0.87, 0.98, t) * (1 - cloud * 0.8);
    const turn = Math.PI * (0.05 + t * 0.9);
    this.direction.set(Math.cos(turn) * 1.05, 0.06 + Math.sin(turn) * 0.85, 0.58 + Math.sin(turn) * 0.2).normalize();
    u.uSunDir.value.copy(this.direction);
    this.sun.color.copy(u.uSun.value);
    this.sun.intensity = lerp(a.power, b.power, k) * (1 - cloud * 0.8);
    // Hold the shadow map still against its own texels, or the edges crawl as the day turns.
    const grid = 26 / this.sun.shadow.mapSize.x;
    this.sun.target.position.set(Math.round(focus.x / grid) * grid, Math.round(focus.y / grid) * grid, Math.round(focus.z / grid) * grid);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.direction, 34);
    this.fill.color.lerpColors(a.above, b.above, k).lerp(this.grey, cloud * 0.4);
    this.fill.groundColor.lerpColors(a.below, b.below, k);
    this.fill.intensity = lerp(a.fill, b.fill, k) * (1 + cloud * 0.12);
    this.light = (1 - this.dusk * 0.75) * (1 - cloud * 0.3);
    this.scene.environmentIntensity = 0.42 * this.light;
    this.fog.color.copy(u.uHorizon.value).lerp(u.uZenith.value, 0.18);
    this.fog.density = lerp(0.0085, 0.021, cloud) + smooth(0.16, 0, t) * 0.009;
  }
}

/** One soft outdoor surrounding, drawn once, for every surface to reflect. */
export function surroundings(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 16);
  const p = dome.attributes.position;
  const colour = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) {
    const h = p.getY(i) / 20;
    const up = smooth(-0.04, 0.12, h);
    const high = smooth(0.1, 0.9, h);
    colour[i * 3] = lerp(0.12, lerp(0.95, 0.32, high), up);
    colour[i * 3 + 1] = lerp(0.14, lerp(0.95, 0.55, high), up);
    colour[i * 3 + 2] = lerp(0.06, lerp(0.88, 0.95, high), up);
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const lamp = new THREE.MeshBasicMaterial();
  lamp.color.setRGB(14, 12, 9);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8), lamp);
  sun.position.set(6, 11, 10);
  scene.add(sun);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const texture = maker.fromScene(scene, 0.03).texture;
  maker.dispose();
  return texture;
}
