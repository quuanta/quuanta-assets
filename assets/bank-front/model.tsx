import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { photo } from '../../kit/photos';
import { ct } from '../../kit/core';

const wallM = (c: string) => tm('wall' + c, photo('painted_plaster_wall'), { rough: 0.95, rep: [1.5, 1], bump: 1.5, color: c });
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
const Pic: React.FC<{ p: V3; w: number; h: number; m: M; r?: V3; s?: number }> = ({ p, w, h, m, r, s = 1 }) => (s <= 0 ? null : <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} scale={s} receiveShadow><planeGeometry args={[w, h]} /></mesh>);
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const boardT = (key: string, lines: [string, number, string][], bg: string, w = 1024, h = 256, border = 'rgba(255,255,255,0.75)') => ct('bd_' + key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const tot = lines.reduce((a, l) => a + l[1] * 1.18, 0); let y = (h - tot) / 2;
  for (const [txt, size, col] of lines) { g.fillStyle = col; let sz = size; g.font = `900 ${sz}px ${F}`; while (g.measureText(txt).width > w - 70) { sz -= 3; g.font = `900 ${sz}px ${F}`; } g.fillText(txt, w / 2, y + size * 0.62); y += size * 1.18; }
});
const signM = (k: string, lines: [string, number, string][], bg: string, w = 1024, h = 256) => tm('sg_' + k, boardT(k, lines, bg, w, h, 'rgba(0,0,0,0)'), { rough: 0.75, noBump: true });
const Bank: React.FC<{ p: V3; name?: string; poster?: string[] }> = ({ p, name = 'BANK', poster = ['CAR LOANS', 'PAYSLIP', 'NEEDED'] }) => { const st = wallM('#FFF6E4'); return <group position={p}><Box p={[0, 2.3, -2]} a={[9, 4.6, 4]} m={st} /><Box p={[0, 4.75, -0.6]} a={[9.6, 0.4, 2.4]} m={st} />{[-3.9, -2.2, 2.2, 3.9].map((x) => <Cyl key={x} p={[x, 2.3, 0.35]} a={[0.22, 0.26, 4.55, 24]} m={st} />)}<Box p={[0, 1.35, 0.02]} a={[2.4, 2.7, 0.06]} m={col('#1E3A5A', 0.15, 0.4)} /><Pic p={[0, 3.75, 0.05]} w={3.6} h={0.95} m={signM('bank' + name, [[name, 200, '#FFFFFF']], '#1E3A6A')} /><Pic p={[-3.05, 1.7, 0.04]} w={1.25} h={1.55} m={signM('bankp' + poster.join('|'), poster.map((l, i): [string, number, string] => [l, i ? 120 : 130, i ? '#B8302A' : '#1E3A6A']), '#F6EEDC', 800, 1000)} /></group>; };

export default Bank;
