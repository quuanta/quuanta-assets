import React from 'react';
import * as THREE from 'three';
import { V3, lerp } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
const winTex = () => ct('shipWin', 512, 512, (g) => { g.fillStyle = '#F4F2EA'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 5; y++) { g.fillStyle = '#C8CCD0'; g.fillRect(0, y * 102 + 92, 512, 8); for (let x = 0; x < 7; x++) { g.fillStyle = '#2A4060'; g.beginPath(); g.roundRect(20 + x * 70, y * 102 + 26, 46, 40, 8); g.fill(); } } });
const hullGeo = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; const s = new THREE.Shape(); s.moveTo(-16, 0); s.lineTo(14.5, 0); s.quadraticCurveTo(16.2, 1.6, 18, 4.9); s.lineTo(12.5, 4.1); s.lineTo(-17, 4.1); s.lineTo(-17, 1.4); s.closePath(); g = new THREE.ExtrudeGeometry(s, { depth: 5.4, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.3, bevelSegments: 2 }); g.translate(0, 0, -2.7); return g; }; })();
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const heliTex = () => ct('heli', 512, 512, (g) => { g.fillStyle = '#2E7A5A'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#FFFFFF'; g.lineWidth = 18; g.beginPath(); g.arc(256, 256, 200, 0, 7); g.stroke(); g.strokeStyle = '#F2C24A'; g.beginPath(); g.arc(256, 256, 130, 0, 7); g.stroke(); g.fillStyle = '#FFFFFF'; g.font = `900 180px ${F}`; g.textAlign = 'center'; g.fillText('H', 256, 320); });
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const Derrick: React.FC<{ p: V3; h: number; w: number }> = ({ p, h, w }) => {
  const m = col('#7A8492', 0.5, 0.4), n = Math.round(h / (w * 0.9)), pr = (y: number) => lerp(w / 2, w / 5, y / h);
  return <group position={p}>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => { const d = w / 2 - w / 5; return <Box key={i} p={[a * (w / 2 - d / 2), h / 2, b * (w / 2 - d / 2)]} a={[w * 0.07, h * 1.01, w * 0.07]} m={m} r={[-b * Math.atan(d / h), 0, a * Math.atan(d / h)]} />; })}
    {Array.from({ length: n }, (_, i) => { const y = (i * h) / n, r = pr(y + h / n / 2), hh = h / n; return [-1, 1].map((k) => <group key={i + '_' + k}><Box p={[0, y, k * pr(y)]} a={[pr(y) * 2, w * 0.05, w * 0.05]} m={m} /><Box p={[k * pr(y), y, 0]} a={[w * 0.05, w * 0.05, pr(y) * 2]} m={m} />
      <Box p={[0, y + hh / 2, k * r]} a={[w * 0.04, Math.hypot(hh, r * 2), w * 0.04]} m={m} r={[0, 0, (i % 2 ? 1 : -1) * Math.atan((r * 2) / hh)]} /><Box p={[k * r, y + hh / 2, 0]} a={[w * 0.04, Math.hypot(hh, r * 2), w * 0.04]} m={m} r={[(i % 2 ? 1 : -1) * Math.atan((r * 2) / hh), 0, 0]} /></group>); })}
    <Box p={[0, h + w * 0.12, 0]} a={[w * 0.6, w * 0.25, w * 0.6]} m={col('#D8402E', 0.5)} />
    <Box p={[0, h * 0.45, 0]} a={[w * 0.34, w * 0.5, w * 0.3]} m={col('#F2C24A', 0.5, 0.2)} />
  </group>;
};
const Ship: React.FC<{ p: V3; s?: number; r?: number }> = ({ p, s = 1, r = 0 }) => {
  const yel = col('#F2C24A', 0.5, 0.2), wh = tm('shipW', winTex(), { rough: 0.6, noBump: true });
  return <group position={p} scale={s} rotation={[0, r, 0]}>
    <mesh geometry={hullGeo()} material={col('#C8362A', 0.45, 0.15)} castShadow receiveShadow />
    <Box p={[-1.5, 3.55, 3.04]} a={[30, 0.22, 0.12]} m={col('#F4F2EA', 0.6)} /><Box p={[-1.4, 0.35, 3.0]} a={[30, 0.9, 0.14]} m={col('#3A2A3A', 0.7)} />
    <Box p={[-1.5, 4.2, 0]} a={[30, 0.2, 5.6]} m={col('#4A8A6A', 0.8)} />
    <Box p={[11, 6.7, 0]} a={[4.6, 5, 5]} m={wh} /><Box p={[11, 9.6, 0]} a={[5.4, 0.9, 5.4]} m={col('#2A4060', 0.2, 0.4)} /><Box p={[11, 10.2, 0]} a={[5.6, 0.3, 5.6]} m={col('#F4F2EA', 0.6)} />
    <mesh position={[14.6, 11, 0]} material={tm('heliM', heliTex(), { rough: 0.8, noBump: true })} castShadow><cylinderGeometry args={[3.2, 3.2, 0.25, 8]} /></mesh>{[-1, 1].map((k) => <Box key={k} p={[13.6, 7.6, k * 1.6]} a={[0.2, 7, 0.2]} m={col('#C8CCD4', 0.4, 0.6)} />)}
    <Box p={[-12.5, 5.6, 0]} a={[4, 2.8, 4.6]} m={wh} /><Cyl p={[-13.4, 8.2, 0]} a={[0.7, 0.8, 2.6]} m={col('#D8402E', 0.5)} /><Cyl p={[-13.4, 9.6, 0]} a={[0.72, 0.72, 0.4]} m={col('#2A2A30', 0.6)} />
    <Box p={[-1, 5.2, 0]} a={[6.4, 1.8, 5]} m={col('#8A929E', 0.6, 0.3)} /><Derrick p={[-1, 6, 0]} h={15} w={4.4} />
    {[[-7.5, 0.6], [5.6, -0.75]].map(([x, a], i) => <group key={i} position={[x, 4.2, 1.8]}><Cyl p={[0, 1.6, 0]} a={[0.45, 0.55, 3.2]} m={yel} /><Box p={[0, 3.5, 0]} a={[1.2, 1, 1]} m={yel} /><Box p={[-Math.sin(a) * 3.6, 3.6 + Math.cos(a) * 3.6, 0]} a={[0.32, 7.4, 0.32]} m={yel} r={[0, 0, a]} /></group>)}
    {Array.from({ length: 6 }, (_, i) => <Cyl key={i} p={[4.8, 4.6 + (i % 2) * 0.35, -1.4 + i * 0.5]} a={[0.16, 0.16, 5, 10]} r={[0, 0, Math.PI / 2]} m={col('#5A6A8A', 0.4, 0.6)} />)}
  </group>;
};

export default Ship;
