import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { Many } from '../../kit/shapes';

// A Nama mat house, 3.8 m wide and 2 m high: reed mats laid in bands over a dome of bent poles, tied down with rope. Door towards +z. burnt: only the black poles are left.
const K = 'mathut_';
const R = 1.9, H = 2.0;
const dome = (a: number, u: number, k = 1): V3 => { const q = Math.pow(Math.cos(u * Math.PI / 2), 0.62) * R * k; return [Math.sin(a) * q, Math.pow(Math.sin(u * Math.PI / 2), 0.86) * H * k, Math.cos(a) * q]; };
const Model: React.FC<{ p?: V3; seed?: number; burnt?: boolean }> = ({ p = [0, 0, 0], seed = 1, burnt = false }) => {
  const reed = (c: string, i: number) => tm(K + c, ct(K + c, 512, 256, (g, r) => { g.fillStyle = c; g.fillRect(0, 0, 512, 256); for (let x = 0; x < 512; x += 4) { g.fillStyle = r() < 0.5 ? `rgba(60,38,16,${0.1 + r() * 0.24})` : `rgba(255,236,190,${0.08 + r() * 0.24})`; g.fillRect(x, 0, 2 + r() * 2, 256); } g.fillStyle = 'rgba(66,40,18,.55)'; for (const y of [30, 92, 156, 220]) g.fillRect(0, y, 512, 4); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(70,46,22,.18)'; g.fillRect(r() * 512, r() * 256, 20 + r() * 60, 6 + r() * 20); } }), { rough: 1, bump: 3, side: THREE.DoubleSide, rep: [2, 1] });
  const mats = useMemo(() => { const L: { g: THREE.BufferGeometry; c: number }[] = []; const bands = [[0, 0.36], [0.26, 0.62], [0.52, 0.86], [0.78, 1.0]]; let n = seed * 31; bands.forEach(([u0, u1], b) => { const count = [5, 5, 4, 3][b]; for (let i = 0; i < count; i++) { n++; const w = (Math.PI * 2) / count, a0 = (i + (b % 2) * 0.5) * w + rnd(n) * 0.1, a1 = a0 + w * 1.12, N = 22, M = 7, v: number[] = [], uv: number[] = [], id: number[] = [], lift = 1.0 + b * 0.012 + (i % 2) * 0.01; for (let x = 0; x <= N; x++) for (let y = 0; y <= M; y++) { const a = lerp(a0, a1, x / N), sag = 0.012 * Math.sin(x * 1.7 + n) * (1 - y / M); let u = lerp(u0 - (b ? 0.03 : 0), u1, y / M) + sag; if (y === 0) u += rnd(n * 7 + x) * 0.02; const q = dome(a, Math.max(0, Math.min(1, u)), lift); v.push(...q); uv.push(x / N, y / M); } for (let x = 0; x < N; x++) for (let y = 0; y < M; y++) { const mid = lerp(a0, a1, (x + 0.5) / N), am = Math.atan2(Math.sin(mid), Math.cos(mid)); if (b < 2 && Math.abs(am) < (b ? 0.24 : 0.27) && (b === 0 || y < 3)) continue; const q = x * (M + 1) + y; id.push(q, q + M + 1, q + 1, q + 1, q + M + 1, q + M + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals(); L.push({ g, c: n % 3 }); } }); return L; }, [seed]);
  const poles = useMemo(() => Array.from({ length: burnt ? 11 : 9 }, (_, i) => { const a = (i / (burnt ? 11 : 9)) * Math.PI * 2 + 0.3, end = burnt ? 0.35 + rnd(i * 3 + seed) * 0.55 : 1, P = Array.from({ length: 12 }, (_, j) => new THREE.Vector3(...dome(a + (burnt ? Math.sin(j + i) * 0.012 * j : 0), (j / 11) * end, 0.985))); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 30, burnt ? 0.032 : 0.026, 7); }), [seed, burnt]);
  const ropes = useMemo(() => [0.55, 1.5, 2.5, 3.6, 4.5, 5.5].map((a) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_, j) => new THREE.Vector3(...dome(a + j * 0.05, j / 13, 1.055)))), 40, 0.013, 6)), []);
  const cs = ['#B79A68', '#A98A58', '#C4AA7A'], char = tm(K + 'char', null, { color: '#1C1613', rough: 1 }), pole = tm(K + 'pole', null, { color: '#6E5438', rough: 1 });
  return <group position={p}>
    {poles.map((g, i) => <mesh key={i} geometry={g} material={burnt ? char : pole} castShadow />)}
    {burnt ? <>
      <mesh position={[0, 0.012, 0]} rotation-x={-Math.PI / 2} material={tm(K + 'ash', ct(K + 'ash', 256, 256, (g, r) => { const q = g.createRadialGradient(128, 128, 20, 128, 128, 126); q.addColorStop(0, 'rgba(34,28,26,1)'); q.addColorStop(0.7, 'rgba(48,40,36,.85)'); q.addColorStop(1, 'rgba(60,50,44,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 300; i++) { g.fillStyle = r() < 0.5 ? 'rgba(150,140,130,.4)' : 'rgba(10,8,8,.5)'; g.beginPath(); g.arc(60 + r() * 136, 60 + r() * 136, 1 + r() * 4, 0, 7); g.fill(); } }), { rough: 1, transparent: true })} receiveShadow><circleGeometry args={[2.5, 40]} /></mesh>
      <Many n={90} g={useMemo(() => new THREE.CylinderGeometry(0.02, 0.026, 0.5, 6), [])} m={char} put={(i, o) => { const a = rnd(i * 3.3 + seed) * 6.28, r = Math.sqrt(rnd(i * 5.1)) * 1.8; o.position.set(Math.cos(a) * r, 0.03, Math.sin(a) * r); o.rotation.set(Math.PI / 2, rnd(i) * 3, rnd(i * 7) * 3); }} />
    </> : <>
      {mats.map(({ g, c }, i) => <mesh key={i} geometry={g} material={reed(cs[c], c)} castShadow receiveShadow />)}
      {ropes.map((g, i) => <mesh key={i} geometry={g} material={col('#5E4630', 1)} castShadow />)}
      <mesh position={[0, 0.5, 1.5]} material={col('#0E0906', 1)}><planeGeometry args={[1.02, 1.0]} /></mesh>
      <mesh position={[0, 1.0, 1.42]} rotation-x={-0.35} material={col('#0E0906', 1)}><circleGeometry args={[0.5, 24, 0, Math.PI]} /></mesh>
    </>}
  </group>;
};
export default Model;
