// Light sources give light. Everything in a place that shines by itself (a flame, a lamp, a lit sign) gets a halo in the air, lights the things round it, and warms the side of the people nearest to it. Flames flicker.
import * as THREE from 'three';
import { glowTex, rnd } from './core';

const FLAMES = ['cooking-fire', 'writing-table', 'street-grill', 'candle', 'torch'], MAX = 4;
type Lamp = { at: THREE.Vector3; color: THREE.Color; reach: number; halo: number; flame: boolean; from: THREE.Object3D };
/** what people see of the lamps: one set of values shared by everyone in the shot */
const spots = { value: Array.from({ length: MAX }, () => new THREE.Vector4(0, -99, 0, 0.001)) }, tints = { value: Array.from({ length: MAX }, () => new THREE.Color(0, 0, 0)) };

/** Finds what shines in this shot, brightest and nearest first. */
const find = (roots: THREE.Object3D[], near: THREE.Vector3): Lamp[] => {
  const L: Lamp[] = [], box = new THREE.Box3(), one = new THREE.Box3(); for (const root of roots) { root.updateWorldMatrix(true, true); const seen = new Set<THREE.Object3D>();
    root.traverse((o) => { if (!o.userData.item || seen.has(o)) return; seen.add(o); box.makeEmpty(); const c = new THREE.Color(0, 0, 0); let n = 0;
      o.traverse((x) => { if (x !== o && x.userData.item) seen.add(x); const m = x as THREE.Mesh, a = m.material as THREE.MeshStandardMaterial; if (!m.isMesh || !m.visible || Array.isArray(a) || !a.emissive || a.emissiveIntensity < 1.4 || a.emissive.r + a.emissive.g + a.emissive.b < 0.4) return; one.setFromObject(m); box.union(one); c.add(a.emissive); n++; });
      if (!n || box.isEmpty()) return; const at = box.getCenter(new THREE.Vector3()), size = Math.min(1.2, box.getSize(new THREE.Vector3()).length()), use = String(o.userData.item), flame = FLAMES.includes(use), big = use === 'cooking-fire' || use === 'street-grill'; L.push({ at, color: c.multiplyScalar(1 / n).lerp(new THREE.Color('#FFC070'), flame ? 0.35 : 0), reach: big ? 4.6 : flame ? 2.7 : 3 + size * 2.4, halo: big ? 1.9 : flame ? 0.62 : 0.5 + size * 0.9, flame, from: root }); }); }
  return L.sort((a, b) => a.at.distanceTo(near) / a.reach - b.at.distanceTo(near) / b.reach).slice(0, MAX); };

/** Puts the light in. dark: 1 at night, less at dusk, almost nothing by day. Gives back what has to happen in every picture. */
export const lamps = (sc: THREE.Scene, roots: THREE.Object3D[], near: THREE.Vector3, dark: number) => {
  for (let i = 0; i < MAX; i++) { spots.value[i].set(0, -99, 0, 0.001); tints.value[i].setRGB(0, 0, 0); }
  const L = dark < 0.05 ? [] : find(roots, near), parts = L.map((l) => { const hold = new THREE.Group(); hold.position.copy(l.at); const big = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: l.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })), core = big.clone(); core.material = big.material.clone(); core.material.color = l.color.clone().lerp(new THREE.Color('#FFF6DC'), 0.6); big.renderOrder = core.renderOrder = 4; const p = new THREE.PointLight(l.color, 0, l.reach * 2.4, 1.5); p.position.y = 0.16; hold.add(big, core, p); sc.add(hold); return { l, hold, big, core, p }; });
  return (t: number) => parts.forEach(({ l, hold, big, core, p }, i) => { const on = l.from.visible, k = !l.flame ? 1 : 1 + 0.13 * Math.sin(t * 11.3 + i * 2) + 0.09 * Math.sin(t * 23.7 + i) + 0.1 * (rnd(Math.floor(t * 14) + i * 31) - 0.5); hold.visible = on; big.scale.setScalar(l.halo * 2.6 * (0.94 + 0.06 * k)); core.scale.setScalar(l.halo * 0.8 * k); big.material.opacity = 0.3 * dark * k; core.material.opacity = 0.5 * dark * k; p.intensity = on ? (l.reach > 4 ? 8 : 1.3) * dark * k : 0; spots.value[i].set(l.at.x, l.at.y, l.at.z, on ? l.reach : 0.001); tints.value[i].copy(l.color).multiplyScalar(dark * k); });
};
/** Lets a flat drawn person take the light of the lamps: strongest on the side that faces them. */
export const litByLamps = (m: THREE.MeshBasicMaterial) => { m.onBeforeCompile = (q) => { q.uniforms.lampAt = spots; q.uniforms.lampHue = tints;
  q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLamp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLamp = (modelMatrix * vec4(position, 1.)).xyz;');
  q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLamp; uniform vec4 lampAt[${MAX}]; uniform vec3 lampHue[${MAX}];`).replace('#include <alphatest_fragment>', `#include <alphatest_fragment>\nvec3 lampSum = vec3(0.); for (int i = 0; i < ${MAX}; i++) { float f = max(0., 1. - distance(vLamp, lampAt[i].xyz) / lampAt[i].w); lampSum += lampHue[i] * f * f; }\ndiffuseColor.rgb = diffuseColor.rgb * (1. + min(lampSum, vec3(1.)) * .85) + lampSum * .025;`); }; m.customProgramCacheKey = () => 'lamps'; return m; };
