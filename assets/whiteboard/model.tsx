// Whiteboard with a plan on it
import React from 'react';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Bend, Sheet } from '../../kit/shapes';

const K = 'whiteboard_';
const Model: React.FC<{ p?: V3; onStand?: boolean }> = ({ p = [0, 0, 0], onStand = true }) => {
  const steel = col('#C4C9CC', 0.3, 0.8, 1.6), y = 1.35, face = tm(K + 'plan', ct(K + 'plan', 1536, 960, (g, r) => { g.fillStyle = '#FCFCFA'; g.fillRect(0, 0, 1536, 960); g.lineCap = g.lineJoin = 'round'; const line = (c: string, w: number, p: number[][]) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x + (r() - 0.5) * 5, y + (r() - 0.5) * 5)); g.stroke(); }, word = (t: string, x: number, y: number, s: number, c: string) => { g.fillStyle = c; g.font = `700 ${s}px "Marker Felt", "Comic Sans MS", sans-serif`; g.textAlign = 'center'; g.fillText(t, x, y); }; word('HOW DO WE GET PAID?', 768, 130, 92, '#1E3A8A'); line('#1E3A8A', 7, [[270, 160], [768, 168], [1270, 158]]); [['MAKE', 250], ['SELL', 768], ['REPEAT', 1286]].forEach(([t, x], i) => { const X = x as number; line('#17191B', 9, [[X - 170, 290], [X + 170, 290], [X + 170, 460], [X - 170, 460], [X - 170, 290]]); word(t as string, X, 405, 84, '#17191B'); if (i < 2) { line('#C8322A', 10, [[X + 195, 375], [X + 325, 375]]); line('#C8322A', 10, [[X + 290, 340], [X + 325, 375], [X + 290, 410]]); } }); line('#17191B', 7, [[140, 860], [140, 560]]); line('#17191B', 7, [[140, 860], [700, 860]]); line('#2E8A4A', 12, [[150, 840], [260, 800], [360, 810], [480, 700], [580, 640], [690, 560]]); word('1. who buys?', 1130, 620, 66, '#2E8A4A'); word('2. what price?', 1150, 720, 66, '#2E8A4A'); word('3. how often?', 1146, 820, 66, '#2E8A4A'); }), { rough: 0.18, env: 1.3, noBump: true });
  return <group position={p}>
    <RBox p={[0, y, 0]} a={[1.84, 1.18, 0.022]} m={steel} r={0.008} /><Sheet p={[0, y, 0.0125]} w={1.78} h={1.12} m={face} /><RBox p={[0, y - 0.6, 0.045]} a={[1.2, 0.014, 0.08]} m={steel} r={0.005} />
    {['#C8322A', '#1E3A8A', '#2E8A4A', '#17191B'].map((c, i) => <group key={c} position={[-0.36 + i * 0.16, y - 0.585, 0.055]}><mesh rotation-z={Math.PI / 2} material={col('#F4F4F0', 0.4)} castShadow><cylinderGeometry args={[0.008, 0.008, 0.1, 14]} /></mesh><mesh position={[0.06, 0, 0]} rotation-z={Math.PI / 2} material={col(c, 0.4)} castShadow><cylinderGeometry args={[0.009, 0.009, 0.04, 14]} /></mesh></group>)}<RBox p={[0.36, y - 0.573, 0.05]} a={[0.13, 0.036, 0.05]} m={col('#2E5A8A', 0.8)} r={0.008} />
    {onStand && [-0.86, 0.86].map((x) => <group key={x}><RBox p={[x, 0.97, -0.03]} a={[0.035, 1.84, 0.035]} m={steel} r={0.008} /><Bend at={[[x, 0.075, -0.3], [x, 0.1, -0.1], [x, 0.1, 0.05], [x, 0.075, 0.25]]} r={0.018} m={steel} />{[-0.3, 0.25].map((z) => <mesh key={z} position={[x, 0.033, z]} rotation-z={Math.PI / 2} material={col('#1B1D1F', 0.6)} castShadow><cylinderGeometry args={[0.033, 0.033, 0.026, 20]} /></mesh>)}</group>)}
  </group>;
};
export default Model;
