import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, rnd, lerp } from '../../kit/core';

// A field of wild grass, w by d metres, in patches with ground showing between them. It leans and ripples in the wind of a reel.
// color: dry (southern Namibia before the rain), gold (late in the day) or green (after rain). tall: height of the longest blades in metres. full: 0 to 1, how much of the ground is covered. far: wide simple blades for ground more than 12 m from the camera.
const HUES: Record<string, string[]> = { dry: ['#C9AE6E', '#B79A58', '#D8C48A', '#A48B52', '#9A9156', '#E2D09C', '#8C8650', '#B98A52'], gold: ['#D9A850', '#C08C3C', '#E8C678', '#A87A38', '#B99A4A', '#F0D690', '#97803C', '#C97F3E'], green: ['#8FA04A', '#75903E', '#A9B45E', '#6A8038', '#B7B66A', '#8A9A52', '#5E7434', '#C2B46A'] };
const smooth = (u: number) => u * u * (3 - 2 * u);
const field = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), u = smooth(x - i), v = smooth(z - j), h = (a: number, b: number) => rnd(a * 12.7 + b * 311.9 + 5); return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); };
const Model: React.FC<{ p?: V3; w?: number; d?: number; tall?: number; full?: number; color?: string; far?: boolean; seed?: number }> = ({ p = [0, 0, 0], w = 8, d = 6, tall = 0.42, full = 0.75, color = 'dry', far = false, seed = 1 }) => {
  const mesh = useMemo(() => {
    // one tuft: blades fanned out from a small root, dark at the foot and bright at the tip, all lit as one soft surface
    const B = far ? 7 : 13, SEG = far ? 2 : 3, v: number[] = [], c: number[] = [], nn: number[] = [], id: number[] = [];
    for (let b = 0; b < B; b++) { const a = (b / B) * 6.283 + rnd(b * 3.1) * 0.9, lean = lerp(0.12, 0.62, rnd(b * 5.7)), h = lerp(0.55, 1, rnd(b * 7.9)), root = rnd(b * 2.3) * 0.09, wide = far ? 0.05 : 0.019, sx = Math.cos(a), sz = Math.sin(a), o = v.length / 3;
      for (let s = 0; s <= SEG; s++) { const u = s / SEG, out = root + lean * u * u * h, y = h * u * (1 - 0.16 * u * lean), hw = wide * (1 - u) ** 0.7 * (s === SEG ? 0 : 1); for (const e of s === SEG ? [0] : [-1, 1]) { v.push(sx * out - sz * hw * e, y, sz * out + sx * hw * e); const k = lerp(0.34, 1.12, u ** 0.8); c.push(k, k * lerp(0.94, 1, u), k * lerp(0.86, 1, u)); nn.push(sx * 0.28, 0.93, sz * 0.28); } }
      for (let s = 0; s < SEG; s++) { const q = o + s * 2; if (s === SEG - 1) id.push(q, q + 1, q + 2); else id.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setIndex(id);
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, side: THREE.DoubleSide, envMapIntensity: 0.7 }), H = HUES[color] ?? HUES.dry, L: [number, number, number][] = [], step = far ? 0.42 : 0.17;
    for (let i = 0; i < w / step; i++) for (let j = 0; j < d / step; j++) { const q = i * 517.3 + j * 13.7 + seed * 91, x = -w / 2 + (i + rnd(q)) * step, z = -d / 2 + (j + rnd(q + 0.5)) * step, k = field(x * 0.55 + seed * 9, z * 0.55) * 0.7 + field(x * 1.7 + seed, z * 1.7) * 0.3; if (k > lerp(0.12, 0.94, full)) continue; L.push([x, z, k]); }
    const mesh = new THREE.InstancedMesh(g, m, L.length), o = new THREE.Object3D(), t = new THREE.Color();
    L.forEach(([x, z, k], i) => { const q = i * 7.31 + seed, big = lerp(0.45, 1, rnd(q)) * lerp(1.12, 0.6, k); o.position.set(x, -0.01, z); o.rotation.set(0, rnd(q + 1) * 6.283, 0); o.scale.set(tall * lerp(0.7, 1.15, rnd(q + 2)), tall * big, tall * lerp(0.7, 1.15, rnd(q + 3))); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); mesh.setColorAt(i, t.set(H[Math.floor(rnd(q + 4) * H.length)]).multiplyScalar(lerp(0.82, 1.14, field(x * 0.3 + 40, z * 0.3)))); });
    mesh.castShadow = !far; mesh.receiveShadow = true; mesh.userData.keep = true; mesh.frustumCulled = false; return mesh;
  }, [w, d, tall, full, color, far, seed]);
  return <group position={p}><primitive object={mesh} /></group>;
};
export default Model;
