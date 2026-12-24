// Makes a place look lived in: dust and damp low on walls, stains, worn paint, cracks, and wind in the leaves. Works on any asset.
import * as THREE from 'three';
import { ct } from './core';

/** The clock and strength of the wind, shared by everything that moves in it. */
export const WIND = { t: { value: 0 }, k: { value: 1 } };
/** Things that move in the wind, and how far. */
export const WINDY: Record<string, number> = { 'acacia-tree': 0.05, 'palm-tree': 0.09, bush: 0.05, 'grass-tuft': 0.16, 'grass-field': 0.3, 'pot-plant': 0.03, 'washing-line': 0.09, 'sun-umbrella': 0.02, 'market-stall': 0.012 };
const NOISE = `float wh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
/** wear: 0 = straight from the shop, 1 = used every day, 2 = left alone for years. */
const worn = (m: THREE.MeshStandardMaterial, wear: number, dust: string, sway: number) => {
  const c = m.clone(); c.name = m.name; const D = new THREE.Color(dust);
  c.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { wT: WIND.t, wK: WIND.k, wDust: { value: D } });
    s.vertexShader = 'varying vec3 wP; varying vec3 wN; uniform float wT; uniform float wK;\n' + s.vertexShader.replace('#include <project_vertex>', `vec4 wq = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 wq = instanceMatrix * wq;
#endif
 wq = modelMatrix * wq; wP = wq.xyz; wN = normalize(mat3(modelMatrix) * objectNormal);
 ${sway ? `float wa = ${sway.toFixed(3)} * wK * min(wP.y * .55, 1.6); wq.x += wa * (sin(wT * 1.7 + wP.x * .5) * .6 + sin(wT * 4.3 + wP.x * 2.1 + wP.y) * .3 + .35); wq.z += wa * .5 * sin(wT * 2.3 + wP.z);` : ''}
 vec4 mvPosition = viewMatrix * wq; gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = 'varying vec3 wP; varying vec3 wN; uniform vec3 wDust;\n' + NOISE + '\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
 { float up = abs(wN.y), side = 1. - up, k = ${wear.toFixed(2)};
   float big = wn(wP * 1.3), mid = wn(wP * 4.7 + 9.), fine = wn(wP * 27.);
   float low = side * smoothstep(.62, 0., wP.y - big * .38) * (.35 + .5 * mid);
   float runs = side * smoothstep(.60, .9, wn(vec3(wP.x * 7., wP.y * .55, wP.z * 7.))) * .30;
   float blot = smoothstep(.56, .86, big * .6 + mid * .4) * .26;
   float top = smoothstep(.6, 1., wN.y) * (.10 + .22 * mid) * step(.05, wP.y);
   diffuseColor.rgb = mix(diffuseColor.rgb, wDust, clamp((low * .62 + top) * k, 0., .72));
   diffuseColor.rgb *= 1. - clamp((runs + blot) * k, 0., .5);
   diffuseColor.rgb *= 1. - side * smoothstep(1.1, 0., wP.y) * .3; // light does not reach the corner where a wall meets the ground
   diffuseColor.rgb *= 1. + (fine - .5) * .13 * k; }`);
  };
  c.customProgramCacheKey = () => `worn${wear}${sway}`; return c;
};
const made = new Map<string, THREE.Material>();
/** Goes over a finished scene once. Lamps, glass and see-through things stay clean. */
export const weather = (root: THREE.Object3D, wear = 1, dust = '#A98A62') => {
  const go = (o: THREE.Object3D, use: string) => {
    use = (o.userData.item as string) ?? use; const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
    if (m && !Array.isArray(m) && m.isMeshStandardMaterial && !m.transparent && !(m.emissiveIntensity > 0 && m.emissive.getHex()) && !o.userData.ground) { const sway = WINDY[use] ?? 0, id = [m.uuid, wear, dust, sway].join(); let w = made.get(id); if (!w) made.set(id, (w = worn(m, sway ? wear * 0.4 : wear, dust, sway))); (o as THREE.Mesh).material = w; }
    o.children.forEach((c) => go(c, use));
  }; go(root, '');
};
/** Cracks, stains, tyre marks, small stones, dry leaves and litter: a clear sheet to lay over the ground. */
/** old: a story from before cars, so hoofprints instead of tyre marks and no litter */
export const dirt = (kind: string, inside = false, old = false) => ct(`dirt_${kind}${inside}${old}`, 2048, 2048, (g, r) => {
  const S = 2048, soft = kind === 'sand' || kind === 'grass', hard = !soft; g.clearRect(0, 0, S, S);
  const blot = (x: number, y: number, a: number, c: string, k: number) => { const e = g.createRadialGradient(x, y, 0, x, y, a); e.addColorStop(0, `rgba(${c},${k})`); e.addColorStop(0.6, `rgba(${c},${k * 0.6})`); e.addColorStop(1, `rgba(${c},0)`); g.fillStyle = e; g.fillRect(x - a, y - a, a * 2, a * 2); };
  for (let i = 0; i < (inside ? 16 : 34); i++) blot(r() * S, r() * S, 60 + r() * 240, r() < 0.5 ? '60,44,30' : soft ? '232,206,160' : '190,164,126', 0.1 + r() * 0.18);
  if (hard) { // cracks that fork
    const crack = (x: number, y: number, a: number, long: number, w: number) => { g.beginPath(); g.moveTo(x, y); for (let i = 0; i < long; i++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 17; y += Math.sin(a) * 17; g.lineTo(x, y); if (w > 1.6 && r() < 0.13) { const [p, q] = [x, y]; g.stroke(); crack(p, q, a + (r() < 0.5 ? 0.9 : -0.9), long * 0.4, w * 0.55); g.beginPath(); g.moveTo(p, q); } } g.lineWidth = w; g.strokeStyle = 'rgba(20,14,10,.86)'; g.stroke(); };
    g.lineJoin = 'round'; for (let i = 0; i < (inside ? 5 : 20); i++) { g.lineWidth = 3; g.strokeStyle = 'rgba(24,18,14,.72)'; crack(r() * S, r() * S, r() * 6.3, 16 + r() * 30, inside ? 2.4 : 3 + r() * 3.4); }
    for (let i = 0; i < (inside ? 4 : 9); i++) blot(r() * S, r() * S, 24 + r() * 60, '16,14,14', 0.4); }
  if (old && !inside) for (let i = 0; i < 9; i++) { let x = r() * S, y = r() * S; const a = r() * 6.3; for (let k = 0; k < 16; k++) { x += Math.cos(a) * 62; y += Math.sin(a) * 62; g.save(); g.translate(x + Math.cos(a + 1.57) * (k % 2 ? 13 : -13), y + Math.sin(a + 1.57) * (k % 2 ? 13 : -13)); g.rotate(a + 1.57); g.strokeStyle = 'rgba(74,44,22,.34)'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 11, Math.PI * 0.86, Math.PI * 2.14); g.stroke(); g.restore(); } }
  if (!old && !inside && (kind === 'tar' || kind === 'sand')) for (let i = 0; i < 3; i++) { const x = r() * S; for (const o of [0, 150]) for (let y = 0; y < S; y += 16) { g.fillStyle = `rgba(40,28,20,${kind === 'tar' ? 0.16 : 0.13})`; g.fillRect(x + o + Math.sin(y / 260 + i) * 40, y, 34, 9); } }
  if (soft) for (let i = 0; i < 60; i++) { const x = r() * S, y = r() * S; for (const [o, p] of [[0, 0], [26, 44]]) { g.fillStyle = 'rgba(80,50,26,.16)'; g.beginPath(); g.ellipse(x + o, y + p, 9, 17, 0.2, 0, 7); g.fill(); } }
  for (let i = 0; i < (inside ? 60 : 420); i++) { const x = r() * S, y = r() * S, q = 2 + r() ** 3 * (inside ? 4 : 11); g.fillStyle = 'rgba(20,14,10,.3)'; g.beginPath(); g.ellipse(x + q * 0.4, y + q * 0.5, q, q * 0.7, 0, 0, 7); g.fill(); const v = 90 + r() * 100; g.fillStyle = `rgb(${v},${v * 0.86},${v * 0.68})`; g.beginPath(); g.ellipse(x, y, q, q * 0.75, r() * 3, 0, 7); g.fill(); }
  if (!inside) for (let i = 0; i < 90; i++) { const x = r() * S, y = r() * S, a = r() * 6.3; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['#8A6A2E', '#A8853A', '#6E5A2A', '#7C7A3A'][Math.floor(r() * 4)]; g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(0, -8, 13, 0); g.quadraticCurveTo(0, 8, -13, 0); g.fill(); g.restore(); }
  if (!old && !inside && hard) for (let i = 0; i < 11; i++) { g.save(); g.translate(r() * S, r() * S); g.rotate(r() * 6.3); const k = i % 3; g.fillStyle = 'rgba(20,14,10,.3)'; g.fillRect(-15, -9, 36, 26); g.fillStyle = k ? (k > 1 ? '#E8E2D2' : '#C8402E') : '#D8C8A0'; g.fillRect(-18, -12, 34, 23); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-18, -2, 34, 3); g.restore(); }
});
