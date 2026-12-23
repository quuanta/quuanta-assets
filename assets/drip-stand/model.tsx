// Drip stand with a bag, a pump and a tube
import React from 'react';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';

const K = 'dripstand_';
const Model: React.FC<{ p?: V3; liquid?: string; pump?: boolean }> = ({ p = [0, 0, 0], liquid = '#DCEFF4', pump = true }) => {
  const steel = col('#CDD3D6', 0.18, 0.85, 1.9), black = col('#26292B', 0.8), bag = tm(K + liquid, ct(K + liquid, 256, 384, (g) => { g.fillStyle = liquid; g.fillRect(0, 0, 256, 384); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(0, 0, 256, 90); g.fillStyle = '#FFFFFF'; g.fillRect(38, 120, 180, 180); g.fillStyle = '#2A5A86'; g.fillRect(38, 120, 180, 34); g.fillStyle = '#5A666E'; for (let i = 0; i < 6; i++) g.fillRect(52, 172 + i * 20, 90 + ((i * 53) % 60), 7); for (let i = 0; i < 9; i++) g.fillRect(226, 100 + i * 24, 18, 3); }), { rough: 0.15, env: 1.8, noBump: true });
  return <group position={p}>
    {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2 + 0.3, c = Math.cos(a), s = Math.sin(a); return <group key={i}><Bend at={[[c * 0.03, 0.17, s * 0.03], [c * 0.16, 0.13, s * 0.16], [c * 0.29, 0.085, s * 0.29]]} r={0.015} m={steel} /><mesh position={[c * 0.29, 0.034, s * 0.29]} rotation={[Math.PI / 2, 0, 0.4]} material={black} castShadow><cylinderGeometry args={[0.034, 0.034, 0.028, 18]} /></mesh></group>; })}
    <Turned line={[[0.05, 0.13], [0.05, 0.19], [0.022, 0.22]]} m={black} /><Post p={[0, 0.16, 0]} h={1.0} top={0.016} m={steel} /><Post p={[0, 1.1, 0]} h={0.86} top={0.011} m={steel} /><Turned line={[[0.012, 1.1], [0.028, 1.11], [0.028, 1.17], [0.012, 1.18]]} m={black} />
    {[1, -1].map((s) => <Bend key={s} at={[[0, 1.95, 0], [s * 0.09, 1.96, 0], [s * 0.15, 1.92, 0], [s * 0.17, 1.95, 0], [s * 0.17, 1.98, 0]]} r={0.006} m={steel} />)}
    <RBox p={[0.15, 1.72, 0]} a={[0.15, 0.27, 0.05]} m={bag} r={0.024} /><RBox p={[0.15, 1.87, 0]} a={[0.06, 0.05, 0.012]} m={bag} r={0.005} /><Post p={[0.15, 1.5, 0]} h={0.08} top={0.011} m={tm(K + 'drop', null, { color: '#EAF4F6', rough: 0.05, transparent: true, opacity: 0.6 })} />
    <Bend at={[[0.15, 1.58, 0], [0.15, 1.46, 0], [0.13, 1.25, 0.05], [0.09, 1.12, 0.08], [0.16, 0.86, 0.12], [0.3, 0.74, 0.12], [0.42, 0.82, 0.1]]} r={0.0045} m={col('#E6EEF0', 0.2)} />
    {pump && <group position={[0, 1.18, 0.07]}><RBox p={[0, 0, 0]} a={[0.2, 0.16, 0.1]} m={col('#EDF0F1', 0.4)} r={0.02} /><RBox p={[-0.03, 0.025, 0.052]} a={[0.11, 0.07, 0.006]} m={tm(K + 'screen', ct(K + 'screen', 128, 80, (g) => { g.fillStyle = '#0E2A30'; g.fillRect(0, 0, 128, 80); g.fillStyle = '#6AF0B0'; g.font = 'bold 44px monospace'; g.fillText('120', 24, 54); }), { emissive: '#FFFFFF', emi: 0.7, emiMap: true, noBump: true })} r={0.002} />{[0, 1, 2].map((i) => <RBox key={i} p={[-0.06 + i * 0.045, -0.045, 0.052]} a={[0.028, 0.022, 0.008]} m={col(['#3AA05A', '#E0A82E', '#C83A2E'][i], 0.5)} r={0.004} />)}</group>}
  </group>;
};
export default Model;
