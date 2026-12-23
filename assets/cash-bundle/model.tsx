// Cash bundle v2: many separate notes, a little uneven, held by a paper band. cur 'N$' gives Namibian dollars, 'US$' US ones.
import React from 'react';
import { V3, rnd } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { RBox } from '../../kit/shapes';
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const noteT = (cur: string, amt: string, a: string, b: string) => ct('cash2_note' + cur + amt, 768, 384, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 768, 0); gr.addColorStop(0, a); gr.addColorStop(0.5, b); gr.addColorStop(1, a); g.fillStyle = gr; g.fillRect(0, 0, 768, 384);
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { g.beginPath(); for (let x = 0; x <= 768; x += 16) g.lineTo(x, 192 + Math.sin(x * 0.016 + i * 0.4) * (30 + i * 6)); g.stroke(); }
  g.strokeStyle = '#FFF8E8'; g.lineWidth = 16; g.strokeRect(16, 16, 736, 352); g.strokeStyle = 'rgba(30,20,30,0.55)'; g.lineWidth = 4; g.strokeRect(30, 30, 708, 324);
  g.fillStyle = '#FFF4DC'; g.beginPath(); g.ellipse(384, 192, 104, 132, 0, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(50,30,40,0.75)'; g.beginPath(); g.ellipse(384, 172, 46, 58, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(384, 326, 104, 96, 0, 0, 7); g.fill(); g.restore();
  g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(40,20,30,0.85)'; g.lineWidth = 10; g.lineJoin = 'round'; g.textAlign = 'center'; g.font = `900 104px ${F}`; for (const [x, y] of [[156, 142], [612, 326]]) { g.strokeText(cur + amt, x, y); g.fillText(cur + amt, x, y); }
  for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(60,40,30,0.08)'; g.fillRect(r() * 768, r() * 384, 4, 3); }
});
const bandT = (cur: string) => ct('cash2_band' + cur, 128, 256, (g, r) => { g.fillStyle = '#F6EEDC'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#C8362A'; g.fillRect(0, 0, 14, 256); g.fillRect(114, 0, 14, 256); for (let i = 0; i < 200; i++) { g.fillStyle = 'rgba(120,90,60,0.12)'; g.fillRect(r() * 128, r() * 256, 3, 6); } });
const Cash: React.FC<{ p: V3; r?: V3; s?: number; cur?: string; k?: number }> = ({ p, r = [0, 0, 0], s = 1, cur = 'N$', k = 0 }) => {
  const nam = cur === 'N$', edge = nam ? ['#E8A09A', '#F6D8CE', '#D87A74', '#F2C4BA'] : ['#8AC49A', '#D4ECD4', '#6AAA7C', '#B4DCBC'], N = 15, h = 0.0042;
  const top = tm('cash2_top' + cur, noteT(cur, '100', nam ? '#D8504A' : '#4E9A68', nam ? '#F09A7A' : '#9AD0A4'), { rough: 0.85, noBump: true });
  const off = (i: number): V3 => [(rnd(i * 3 + k) - 0.5) * 0.008, 0, (rnd(i * 5 + k + 1) - 0.5) * 0.007];
  return (
    <group position={p} rotation={r} scale={s}>
      {Array.from({ length: N }, (_, i) => { const o = off(i); return <mesh key={i} position={[o[0], h * (i + 0.5), o[2]]} rotation={[0, (rnd(i + k * 7) - 0.5) * 0.035, 0]} material={tm('cash2_e' + cur + (i % 4), null, { color: edge[i % 4], rough: 0.95 })} castShadow receiveShadow><boxGeometry args={[0.2, h * 0.93, 0.1]} /></mesh>; })}
      <mesh position={[off(N - 1)[0], h * N + 0.0004, off(N - 1)[2]]} rotation={[-Math.PI / 2, 0, (rnd(N - 1 + k * 7) - 0.5) * 0.035]} material={top} receiveShadow><planeGeometry args={[0.198, 0.099]} /></mesh>
      <RBox p={[0, (h * N) / 2 + 0.0005, 0]} a={[0.034, h * N + 0.004, 0.112]} m={tm('cash2_b' + cur, bandT(cur), { rough: 0.9, noBump: true })} r={0.004} />
    </group>
  );
};
export default Cash;
