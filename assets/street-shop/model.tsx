import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { photo } from '../../kit/photos';
import { ct } from '../../kit/core';

const SHOPS: [string, string, [string, number, string][], string][] = [
  ['#5EC8B0', 'salon', [['BRENDA\'S SALON', 130, '#FFFFFF'], ['BRAIDS · FADES · NAILS', 64, '#FFE14A']], '#8A2A6A'], ['#F2C24A', 'takeaway', [['KATUTURA TAKE AWAY', 110, '#FFE14A'], ['FAT CAKES · FISH · CHIPS', 62, '#FFFFFF']], '#B8302A'],
  ['#E88A6A', 'tyres', [['TYRE REPAIR', 140, '#FFFFFF'], ['PUNCTURE FIXED NOW', 62, '#FFE14A']], '#1E3A6A'], ['#8AB4E8', 'mini', [['OSHILONGO MINI MARKET', 104, '#FFFFFF'], ['BREAD · AIRTIME · COLD DRINKS', 60, '#1A1A1A']], '#E8742A'],
];
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const wallM = (c: string) => tm('wall' + c, photo('painted_plaster_wall'), { rough: 0.95, rep: [1.5, 1], bump: 1.5, color: c });
const tin = (c = '#C8D0D4') => tm('tin' + c, photo('corrugated_iron_02'), { rough: 0.5, metal: 0.4, rep: [2, 1], bump: 2, color: c });
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const Pic: React.FC<{ p: V3; w: number; h: number; m: M; r?: V3; s?: number }> = ({ p, w, h, m, r, s = 1 }) => (s <= 0 ? null : <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} scale={s} receiveShadow><planeGeometry args={[w, h]} /></mesh>);
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const boardT = (key: string, lines: [string, number, string][], bg: string, w = 1024, h = 256, border = 'rgba(255,255,255,0.75)') => ct('bd_' + key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const tot = lines.reduce((a, l) => a + l[1] * 1.18, 0); let y = (h - tot) / 2;
  for (const [txt, size, col] of lines) { g.fillStyle = col; let sz = size; g.font = `900 ${sz}px ${F}`; while (g.measureText(txt).width > w - 70) { sz -= 3; g.font = `900 ${sz}px ${F}`; } g.fillText(txt, w / 2, y + size * 0.62); y += size * 1.18; }
});
const signM = (k: string, lines: [string, number, string][], bg: string, w = 1024, h = 256) => tm('sg_' + k, boardT(k, lines, bg, w, h, 'rgba(0,0,0,0)'), { rough: 0.75, noBump: true });
const Shop: React.FC<{ p?: V3; i?: number; name?: string; line?: string }> = ({ p = [0, 0, 0], i = 0, name, line }) => { const [c, k0, own, bg] = SHOPS[i % SHOPS.length], k = k0 + (name ?? '') + (line ?? ''), lines = own.map(([t, z, q], n) => [(n ? line : name) ?? t, z, q] as [string, number, string]), dark = col('#2A2228', 0.9), bar = col('#E8E4DA', 0.5, 0.3);
  return <group position={p}><Box p={[0, 1.4, -1.6]} a={[4.6, 2.8, 3.2]} m={wallM(c)} /><Box p={[0, 0.25, 0.005]} a={[4.62, 0.5, 0.04]} m={wallM('#8A6A5A')} />
    <Box p={[0, 2.88, -1.6]} a={[4.9, 0.05, 3.5]} m={tin()} /><Box p={[0, 2.16, 0.55]} a={[4.7, 0.03, 1.25]} m={tin('#D8B0A0')} r={[0.14, 0, 0]} />{[-2.2, 2.2].map((x) => <Cyl key={x} p={[x, 1.04, 1.08]} a={[0.03, 0.03, 2.08, 10]} m={bar} />)}
    <Pic p={[0, 2.62, 0.03]} w={4.3} h={0.62} m={signM(k, lines, bg, 1536, 224)} />
    <Pic p={[-1.2, 1.0, 0.03]} w={0.95} h={2.0} m={dark} /><Box p={[0.95, 1.35, 0]} a={[1.5, 1.0, 0.06]} m={col('#33424E', 0.15, 0.4)} />{[0, 1, 2, 3, 4].map((j) => <Box key={j} p={[0.35 + j * 0.3, 1.35, 0.05]} a={[0.025, 1.0, 0.025]} m={bar} />)}<Box p={[0.95, 0.82, 0.06]} a={[1.65, 0.07, 0.16]} m={bar} />
  </group>; };

export default Shop;
