import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, rnd, lerp } from '../../kit/core';

// A dry mountain ridge, 200 m wide, like the Naukluft and the hills round Hornkranz: broken crests, gullies running down, bands of rock, thorn scrub at the foot. Set two or three behind each other and let the haze do the rest.
// tone: red, brown or blue (far away). flat: 1 cuts the tops off into table mountains.
const TONES: Record<string, string[]> = { brown: ['#5E4632', '#7C5E42', '#9A7A56', '#6E6244'], red: ['#6A3E2C', '#8E5538', '#B07850', '#75643F'], blue: ['#4E566E', '#66708A', '#8088A0', '#5E6A78'] };
const smooth = (u: number) => u * u * (3 - 2 * u);
const field = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), u = smooth(x - i), v = smooth(z - j), h = (a: number, b: number) => rnd(a * 17.3 + b * 131.7 + 3); return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); };
const Model: React.FC<{ p?: V3; seed?: number; high?: number; tone?: string; flat?: number }> = ({ p = [0, 0, 0], seed = 1, high = 26, tone = 'brown', flat = 0 }) => {
  const g = useMemo(() => {
    const NX = 260, NZ = 46, W = 200, D = 62, v: number[] = [], c: number[] = [], id: number[] = [], [dark, mid, light, scrub] = (TONES[tone] ?? TONES.brown).map((q) => new THREE.Color(q)), t = new THREE.Color(), s = seed * 37.7;
    const tall = (x: number, z: number) => { const q = (z + D / 2) / D, crest = 0.46 + 0.34 * field(x * 0.026 + s, 1) + 0.24 * field(x * 0.07 + s, 5), along = Math.max(0, 1 - (Math.abs(x) / (W / 2)) ** 5), slope = Math.max(0, 1 - Math.abs(q - 0.42) / 0.5) ** 1.15; let r = 0, a = 1, f = 0.055, sum = 0; for (let o = 0; o < 4; o++) { r += a * (1 - Math.abs(field(x * f + s + o * 9, z * f * 0.62 + o * 4) * 2 - 1)); sum += a; a *= 0.52; f *= 2.15; } r /= sum; let y = high * along * slope * crest * (0.5 + 0.95 * r * r); if (flat) { const top = high * (0.52 + 0.08 * field(x * 0.04 + s, 9)); y = lerp(y, y > top ? top + (y - top) * 0.12 : y, flat); } return y - 0.4; };
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) { const x = (i / NX - 0.5) * W, z = (j / NZ - 0.5) * D, y = tall(x, z), e = tall(x + 0.8, z) - y, band = 0.5 + 0.5 * Math.sin(y * 1.5 + field(x * 0.05, z * 0.05) * 6), up = Math.max(0, Math.min(1, y / high)); t.copy(dark).lerp(mid, 0.3 + 0.55 * band).lerp(light, Math.max(0, up - 0.35) * 0.9 + 0.22 * band * up).lerp(scrub, Math.max(0, 1 - up * 5) * 0.75 * (0.5 + 0.5 * field(x * 0.3, z * 0.3))).multiplyScalar(1 - Math.min(0.32, Math.abs(e) * 0.16)); v.push(x, y, z); c.push(t.r, t.g, t.b); }
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const q = i * (NZ + 1) + j; id.push(q, q + 1, q + NZ + 1, q + 1, q + NZ + 2, q + NZ + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
  }, [seed, high, tone, flat]);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: 0.4 }), []);
  return <group position={p}><mesh geometry={g} material={m} receiveShadow userData={{ keep: true }} /></group>;
};
export default Model;
