import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const Pic: React.FC<{ p: V3; w: number; h: number; m: M; r?: V3; s?: number }> = ({ p, w, h, m, r, s = 1 }) => (s <= 0 ? null : <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} scale={s} receiveShadow><planeGeometry args={[w, h]} /></mesh>);
const lit = (key: string, tex: THREE.Texture, emi = 0.25) => tm('lit_' + key, tex, { rough: 0.7, emissive: '#FFFFFF', emi, emiMap: true, noBump: true });
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const boardT = (key: string, lines: [string, number, string][], bg: string, w = 1024, h = 256, border = 'rgba(255,255,255,0.75)') => ct('bd_' + key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const tot = lines.reduce((a, l) => a + l[1] * 1.18, 0); let y = (h - tot) / 2;
  for (const [txt, size, col] of lines) { g.fillStyle = col; let sz = size; g.font = `900 ${sz}px ${F}`; while (g.measureText(txt).width > w - 70) { sz -= 3; g.font = `900 ${sz}px ${F}`; } g.fillText(txt, w / 2, y + size * 0.62); y += size * 1.18; }
});
const QuayTruck: React.FC<{ p: V3 }> = ({ p }) => { const c = col('#2E9A6A', 0.4, 0.2), rub = col('#1A1A1E', 0.9); return <group position={p}>
  <Box p={[0, 1.75, -2.6]} a={[1.9, 2.2, 3.4]} m={col('#F4EEDC', 0.6)} /><Box p={[0, 1.2, -0.3]} a={[1.75, 1.5, 1.2]} m={c} /><Box p={[0, 1.55, 0.31]} a={[1.5, 0.6, 0.04]} m={col('#22344A', 0.1, 0.5)} /><Box p={[0, 0.86, 0.33]} a={[1.0, 0.34, 0.05]} m={col('#2A2A30', 0.4, 0.5)} />
  {[0, 1, 2].map((i) => <Box key={i} p={[0, 0.76 + i * 0.1, 0.36]} a={[0.94, 0.03, 0.02]} m={col('#D8DCE4', 0.3, 0.8)} />)}<Box p={[0, 0.52, 0.36]} a={[1.8, 0.18, 0.12]} m={col('#D8DCE4', 0.3, 0.8)} />
  {[-1, 1].map((k) => <group key={k}><mesh position={[k * 0.7, 0.86, 0.34]} material={tm('hl', null, { color: '#FFF6D8', emissive: '#FFF0C0', emi: 1.4 })}><sphereGeometry args={[0.11, 16, 10]} /></mesh><Cyl p={[k * 0.8, 0.4, -0.2]} a={[0.4, 0.4, 0.28, 24]} r={[0, 0, Math.PI / 2]} m={rub} /><Cyl p={[k * 0.8, 0.4, -3.4]} a={[0.4, 0.4, 0.28, 24]} r={[0, 0, Math.PI / 2]} m={rub} /><Box p={[k * 1.02, 1.6, 0.2]} a={[0.1, 0.34, 0.06]} m={col('#2A2A30')} /></group>)}
  <Pic p={[0, 2.45, -0.88]} w={1.7} h={0.42} m={lit('trk', boardT('trk', [['SUPPLIES', 170, '#FFFFFF']], '#1E3A5A', 1000, 246), 0.25)} /></group>; };

export default QuayTruck;
