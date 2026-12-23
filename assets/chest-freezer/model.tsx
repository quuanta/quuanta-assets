// Shop freezer
import React from 'react';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Bend, Turned, Sheet } from '../../kit/shapes';

const K = 'chest-freezer_';
const Model: React.FC<{ p?: V3; name?: string }> = ({ p = [0, 0, 0], name = 'ICE COLD' }) => {
  const body = col('#F4F6F6', 0.35), steel = col('#C4C9CC', 0.28, 0.8, 1.6), sign = tm(K + name, ct(K + name, 1024, 360, (g) => { const s = g.createLinearGradient(0, 0, 0, 360); s.addColorStop(0, '#2AA0D8'); s.addColorStop(1, '#1A5AA8'); g.fillStyle = s; g.fillRect(0, 0, 1024, 360); g.fillStyle = 'rgba(255,255,255,0.3)'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(70 + i * 150, 330 + (i % 2) * 24, 70, 0, 7); g.fill(); } g.fillStyle = '#FFFFFF'; g.font = '900 160px "Helvetica Neue", Arial'; g.textAlign = 'center'; g.fillText(name, 512, 220); }), { rough: 0.4, noBump: true });
  return <group position={p}>
    <RBox p={[0, 0.06, 0]} a={[1.66, 0.12, 0.66]} m={col('#2A2D30', 0.7)} r={0.015} />{[[0, 0.42, 0.335, 1.74, 0.66, 0.05], [0, 0.42, -0.335, 1.74, 0.66, 0.05], [-0.845, 0.42, 0, 0.05, 0.66, 0.7], [0.845, 0.42, 0, 0.05, 0.66, 0.7]].map(([x, y, z, a, b, c], i) => <RBox key={i} p={[x, y, z]} a={[a, b, c]} m={body} r={0.018} />)}
    <Sheet p={[0, 0.42, 0.362]} w={1.6} h={0.54} m={sign} /><RBox p={[0, 0.5, 0]} a={[1.66, 0.03, 0.64]} m={tm(K + 'cold', null, { color: '#E8F6FF', emissive: '#BFE4FF', emi: 0.5, rough: 0.6 })} r={0.005} />
    {Array.from({ length: 24 }, (_, i) => <group key={i} position={[-0.7 + (i % 8) * 0.2, 0.515, -0.2 + Math.floor(i / 8) * 0.2]}><Turned line={[[0, 0], [0.066, 0], [0.078, 0.1], [0.085, 0.1], [0.085, 0.125], [0, 0.13]]} m={col(['#F28AA8', '#8A5A3A', '#F6E2A8', '#7AC8A0', '#6A8AD8'][(i * 3) % 5], 0.45)} sides={22} /></group>)}
    {[-0.375, 0.375].map((z) => <Bend key={z} at={[[-0.87, 0.77, z * 0.93], [0, 0.77, z * 0.93], [0.87, 0.77, z * 0.93]]} r={0.018} m={steel} />)}
    {[-0.43, 0.43].map((x) => <group key={x}><RBox p={[x, 0.79 + (x > 0 ? 0.018 : 0), 0]} a={[0.86, 0.012, 0.68]} m={tm(K + 'glass', null, { color: '#CFEAF6', rough: 0.04, metal: 0.1, env: 2.5, transparent: true, opacity: 0.28 })} r={0.004} />{[-0.42, 0.42].map((q) => <RBox key={q} p={[x + q, 0.795 + (x > 0 ? 0.018 : 0), 0]} a={[0.03, 0.025, 0.7]} m={steel} r={0.008} />)}</group>)}
  </group>;
};
export default Model;
