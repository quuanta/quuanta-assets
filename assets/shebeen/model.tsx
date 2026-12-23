import React from 'react';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

type V3 = [number, number, number];
const SHEBEEN: V3 = [0, 0, 0];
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
const signTex = (key: string, lines: [string, number, string][], bg: string, w = 1024, h = 256) => ct('sign_' + key, w, h, (g, r) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${r() * 0.1})`; g.fillRect(r() * w, r() * h, 3, 2); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach(([txt, size, col], i) => { g.fillStyle = col; g.font = `900 ${size}px "Open Sans"`; g.fillText(txt, w / 2 + (r() - 0.5) * 4, (h / (lines.length + 1)) * (i + 1)); });
  g.strokeStyle = 'rgba(30,20,10,0.6)'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
});
const chalkTex = (key: string, lines: [string, number][], w = 512, h = 384) => ct('chalk_' + key, w, h, (g, r) => {
  g.fillStyle = '#20302A'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) { g.fillStyle = 'rgba(230,230,220,0.04)'; g.beginPath(); g.ellipse(r() * w, r() * h, 30 + r() * 60, 10 + r() * 20, r() * 3, 0, 7); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach(([txt, size], i) => { g.fillStyle = 'rgba(245,242,230,0.92)'; g.font = `800 ${size}px "Open Sans"`; g.fillText(txt, w / 2, (h / (lines.length + 1)) * (i + 1)); });
  g.strokeStyle = '#6A4A2A'; g.lineWidth = 18; g.strokeRect(0, 0, w, h);
});
const Shebeen: React.FC = () => {
  const S = SHEBEEN, wall = tm('shebWall', plasterTex('sheb', '#C8343A', '#F2F2F2'), { rough: 0.9, bump: 1.2 });
  const chair = tm('plasticChair', null, { color: '#F4F4F0', rough: 0.4 });
  return (
    <group position={S}>
      <mesh material={wall} position={[0, 1.2, -0.6]} castShadow receiveShadow><boxGeometry args={[3.2, 2.4, 2.4]} /></mesh>
      <mesh material={tm('shebRoof', tinTex(), { rough: 0.45, metal: 0.55, bump: 2 })} position={[0, 2.5, -0.3]} rotation={[-0.1, 0, 0]} castShadow><boxGeometry args={[3.6, 0.03, 3.2]} /></mesh>
      <mesh material={tm('shebDoor', null, { color: '#1A1414', rough: 0.9 })} position={[0.6, 0.95, 0.605]}><planeGeometry args={[0.85, 1.9]} /></mesh>
      <mesh material={tm('shebSign', signTex('sheb', [["MAMA'S SHEBEEN", 110, '#FFE14A'], ['COLD · OPEN LATE', 56, '#FFFFFF']], '#1A1A1A'), { rough: 0.8 })} position={[0, 2.05, 0.61]}><planeGeometry args={[2.4, 0.5]} /></mesh>
      <mesh material={tm('shebChalk', chalkTex('sheb', [['LAGER  N$25', 62], ['DRAUGHT  N$28', 56], ['QUARTS', 48]]), { rough: 0.9 })} position={[-0.8, 1.2, 0.61]}><planeGeometry args={[0.85, 0.65]} /></mesh>
      {[[-0.4, 1.3, 0.4], [0.3, 1.5, -0.3], [1.4, 1.0, 0.2]].map(([x, z, r], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}>
          <mesh material={chair} position={[0, 0.42, 0]} castShadow><boxGeometry args={[0.44, 0.04, 0.42]} /></mesh>
          <mesh material={chair} position={[0, 0.7, -0.2]} rotation={[-0.15, 0, 0]} castShadow><boxGeometry args={[0.44, 0.5, 0.03]} /></mesh>
          {[[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].map(([lx, lz], j) => <mesh key={j} material={chair} position={[lx, 0.21, lz]}><cylinderGeometry args={[0.018, 0.022, 0.42, 6]} /></mesh>)}
        </group>
      ))}
      {[0, 1].map((i) => <mesh key={'bc' + i} material={tm('beerCrate', null, { color: '#2A6A3A', rough: 0.5 })} position={[1.35, 0.15 + i * 0.3, -0.05]} castShadow><boxGeometry args={[0.45, 0.3, 0.32]} /></mesh>)}
    </group>
  );
};

export default Shebeen;
