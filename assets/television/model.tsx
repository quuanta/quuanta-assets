// Television on a stand
import React from 'react';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Post, Bend, Sheet } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'television_';
const Model: React.FC<{ p?: V3; on?: boolean }> = ({ p = [0, 0, 0], on = true }) => {
  const w = wood('#8E5E38', 0.5), black = col('#121416', 0.3, 0.1, 1.4);
  return <group position={p}>
    <RBox p={[0, 0.3, 0]} a={[1.6, 0.36, 0.4]} m={w} r={0.012} /><RBox p={[0, 0.3, 0.19]} a={[0.5, 0.3, 0.03]} m={col('#1C1410', 0.9)} r={0.004} />{[-0.52, 0.52].map((x) => <group key={x}><RBox p={[x, 0.3, 0.203]} a={[0.5, 0.31, 0.016]} m={wood('#A87448', 0.5)} r={0.005} /><mesh position={[x * 0.62, 0.3, 0.222]} material={col('#D8B45A', 0.25, 0.8, 1.6)} castShadow><sphereGeometry args={[0.014, 16, 12]} /></mesh></group>)}{[-0.7, 0.7].flatMap((x) => [-0.14, 0.14].map((z) => <Post key={x + '_' + z} p={[x, 0, z]} h={0.13} top={0.024} foot={0.015} m={w} />))}
    <RBox p={[0, 0.27, 0.2]} a={[0.34, 0.05, 0.03]} m={black} r={0.008} /><RBox p={[0.12, 0.27, 0.216]} a={[0.012, 0.012, 0.003]} m={tm(K + 'led', null, { color: '#3AE07A', emissive: '#3AE07A', emi: 2 })} r={0.001} />
    {[-0.36, 0.36].map((x) => <Bend key={x} at={[[x, 0.486, 0.12], [x, 0.53, 0.0], [x, 0.486, -0.12]]} r={0.009} m={black} />)}<RBox p={[0, 0.86, 0]} a={[1.24, 0.71, 0.035]} m={black} r={0.012} /><RBox p={[0, 0.8, -0.03]} a={[0.8, 0.4, 0.045]} m={black} r={0.016} />
    <Sheet p={[0, 0.865, 0.0182]} w={1.21} h={0.675} m={tm(K + on, ct(K + on, 1024, 576, (g, r) => { if (!on) { g.fillStyle = '#0A0C0E'; g.fillRect(0, 0, 1024, 576); return; } const s = g.createLinearGradient(0, 0, 0, 400); s.addColorStop(0, '#3E8AC8'); s.addColorStop(1, '#F6D8A0'); g.fillStyle = s; g.fillRect(0, 0, 1024, 576); g.fillStyle = '#F2B84A'; g.beginPath(); g.arc(760, 230, 60, 0, 7); g.fill(); for (const [y, c] of [[330, '#D8884A'], [390, '#B8663A'], [450, '#8E4A2E']] as const) { g.fillStyle = c; g.beginPath(); g.moveTo(0, 576); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + Math.sin(x * 0.006 + y) * 40); g.lineTo(1024, 576); g.fill(); } g.fillStyle = '#C8322A'; g.fillRect(40, 470, 170, 56); g.fillStyle = '#FFFFFF'; g.fillRect(210, 470, 620, 56); g.font = '900 34px "Helvetica Neue", Arial'; g.fillText('NEWS', 72, 510); g.fillStyle = '#17191B'; g.fillText('Rain expected in the north', 236, 510); }), { rough: 0.15, noBump: true, emissive: '#FFFFFF', emi: on ? 0.7 : 0, emiMap: true })} />
  </group>;
};
export default Model;
