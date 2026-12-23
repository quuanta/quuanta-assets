import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RBox } from '../../kit/shapes';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

const HOUSE = { w: 3.0, d: 2.6, h: 2.3 };
const blockTex = () => ct('cementBlock', 512, 512, (g, r) => {   // hand-pressed cement bricks laid in courses
  g.fillStyle = '#8A8478'; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) for (let c = -1; c < 5; c++) { const x = c * 128 + (row % 2) * 64, y = row * 64; const v = 0.9 + r() * 0.16; g.fillStyle = `rgb(${Math.round(178 * v)},${Math.round(172 * v)},${Math.round(160 * v)})`; g.fillRect(x + 4, y + 4, 120, 56); }
  for (let i = 0; i < 16000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? 0 : 255},${r() < 0.5 ? 0 : 255},${r() < 0.5 ? 0 : 255},0.07)`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
const plasterTex = (key: string, base: string, lower: string) => ct('plaster_' + key, 1024, 1024, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 400; i++) { const x = r() * 1024, y = r() * 1024, rr = 10 + r() * 80; g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)'; g.beginPath(); g.ellipse(x, y, rr, rr * 0.6, r() * 3, 0, 7); g.fill(); }
  g.fillStyle = lower; g.fillRect(0, 700, 1024, 324);                                 // the painted dado band
  g.fillStyle = 'rgba(120,60,30,0.35)'; for (let x = 0; x < 1024; x += 3) g.fillRect(x, 900 + r() * 40, 3, 124);   // splash dirt
  for (let i = 0; i < 26; i++) { g.strokeStyle = 'rgba(60,40,30,0.35)'; g.lineWidth = 1.5; g.beginPath(); let x = r() * 1024, y = r() * 700; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 40; y += 15 + r() * 25; g.lineTo(x, y); } g.stroke(); }   // cracks
  for (let i = 0; i < 20000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? 0 : 255},${r() < 0.5 ? 0 : 255},${r() < 0.5 ? 0 : 255},0.05)`; g.fillRect(r() * 1024, r() * 1024, 2, 2); }
});
const tinTex = () => ct('corrugated', 512, 512, (g, r) => {
  for (let x = 0; x < 512; x++) { const v = 0.5 + 0.5 * Math.sin((x / 512) * Math.PI * 2 * 16); const c = Math.round(120 + v * 70); g.fillStyle = `rgb(${c},${c - 6},${c - 14})`; g.fillRect(x, 0, 1, 512); }
  for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512, rr = 20 + r() * 90; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(150,70,30,0.55)'); gr.addColorStop(1, 'rgba(150,70,30,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }   // rust
  for (let y = 0; y < 512; y += 128) { g.fillStyle = 'rgba(40,30,20,0.6)'; for (let x = 16; x < 512; x += 32) { g.beginPath(); g.arc(x, y + 8, 3, 0, 7); g.fill(); } }   // nail rows
});
// every piece of wall takes its paint from where it stands, so the pieces read as one coat
const Wall: React.FC<{ x: [number, number]; y: [number, number]; z: [number, number]; h: number; m: THREE.Material }> = ({ x, y, z, h, m }) => {
  const g = useMemo(() => { const b = new THREE.BoxGeometry(x[1] - x[0], y[1] - y[0], z[1] - z[0]).translate((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2), a = b.attributes.position, n = b.attributes.normal, t = b.attributes.uv; for (let i = 0; i < a.count; i++) t.setXY(i, (Math.abs(n.getX(i)) > 0.5 ? a.getZ(i) + 0.9 : a.getX(i) + 1.5) / 3, a.getY(i) / h); return b; }, [...x, ...y, ...z, h]);
  return <mesh geometry={g} material={m} castShadow receiveShadow />;
};
const House: React.FC<{ p: V3; u: number; roof: number; col: string; i: number }> = ({ p, u, roof, col, i }) => {
  const W = HOUSE.w, D = HOUSE.d, H = HOUSE.h, h = Math.max(0.12, H * u);
  const wall = tm('blockWall', blockTex(), { rough: 0.92, bump: 2.2, rep: [2, 1.4] });
  const paint = tm('housePaint' + i, plasterTex('hp' + i, col, '#6A5A48'), { rough: 0.9, bump: 1 });
  const m = u >= 1 && i !== 2 ? paint : wall;   // finished houses are painted; yours stays raw block in S13 for pride
  const tin = tm('roofTin', tinTex(), { rough: 0.45, metal: 0.55, bump: 2, rep: [3, 1] });
  const fz = D / 2;
  return (
    <group position={p}>
      <mesh material={tm('slab', null, { color: '#9A948A', rough: 0.95 })} position={[0, 0.04, 0]} receiveShadow castShadow><boxGeometry args={[W + 0.3, 0.08, D + 0.3]} /></mesh>
      <Wall m={m} h={h} x={[-W / 2, W / 2]} y={[0, h]} z={[-fz, -fz + 0.16]} />
      {[-1, 1].map((sx) => <Wall key={sx} m={m} h={h} x={sx < 0 ? [-W / 2, -W / 2 + 0.16] : [W / 2 - 0.16, W / 2]} y={[0, h]} z={[-fz + 0.16, fz]} />)}
      {/* the front wall: a pier each side of the door and window, one piece under the window, one over both */}
      {[[-W / 2 + 0.16, -0.86], [-0.04, 0.4], [1.08, W / 2 - 0.16]].map(([a, b]) => <Wall key={a} m={m} h={h} x={[a, b]} y={[0, Math.min(h, 1.94)]} z={[fz - 0.16, fz]} />)}
      <Wall m={m} h={h} x={[0.4, 1.08]} y={[0, Math.min(h, 0.95)]} z={[fz - 0.16, fz]} />
      {h > 1.95 && <Wall m={m} h={h} x={[-W / 2 + 0.16, W / 2 - 0.16]} y={[1.94, h]} z={[fz - 0.16, fz]} />}
      {roof > 0 && <>
        <mesh material={tm('door' + (i % 3), null, { color: ['#1E5A9A', '#B8302A', '#2A7A4A'][i % 3], rough: 0.6 })} position={[-0.45, 0.98, fz - 0.06]}><boxGeometry args={[0.82, 1.92, 0.05]} /></mesh>
        <RBox p={[-0.16, 1.0, fz - 0.02]} a={[0.03, 0.12, 0.03]} m={tm('houseHandle', null, { color: '#D8D4C8', rough: 0.3, metal: 0.8, env: 1.5 })} r={0.01} />
        <mesh material={tm('winGlass', null, { color: '#2A3440', rough: 0.1, metal: 0.5, env: 1.4 })} position={[0.74, 1.445, fz - 0.09]}><boxGeometry args={[0.66, 0.97, 0.02]} /></mesh>
        {[[0.42, 1.445, 0.045, 0.99], [1.06, 1.445, 0.045, 0.99], [0.74, 1.445, 0.03, 0.97], [0.74, 0.97, 0.68, 0.045], [0.74, 1.918, 0.68, 0.045]].map(([x, y, a, b]) => <RBox key={x + ',' + y + a} p={[x, y, fz - 0.07]} a={[a, b, 0.05]} m={tm('houseFrame', null, { color: '#F2EEE2', rough: 0.6 })} r={0.008} />)}
        <RBox p={[0.74, 0.93, fz + 0.03]} a={[0.78, 0.05, 0.12]} m={tm('houseSill', null, { color: '#B4AEA2', rough: 0.9 })} r={0.012} />
        <mesh material={tin} position={[0, H + 0.12, 0.1]} rotation={[-0.1, 0, 0]} castShadow receiveShadow><boxGeometry args={[W + 0.5, 0.03, D + 0.7]} /></mesh>
      </>}
      {u > 0.1 && u < 1 && <mesh material={tm('mortarLine', null, { color: '#CFC8BA', rough: 1 })} position={[0, h + 0.012, -fz + 0.08]}><boxGeometry args={[W, 0.024, 0.18]} /></mesh>}
    </group>
  );
};

export default House;
