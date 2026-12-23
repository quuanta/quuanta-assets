// Office desk
import React from 'react';
import { V3, tm, ct, rnd, col } from '../../kit/core';
import { RBox, Bend, Turned, Sheet } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'desk_';
const Model: React.FC<{ p?: V3; color?: string; tidy?: boolean }> = ({ p = [0, 0, 0], color = '#B98652', tidy = false }) => {
  const w = wood(color, 0.5), leg = col('#33383C', 0.45, 0.5);
  return <group position={p}>
    <RBox p={[0, 0.735, 0]} a={[1.5, 0.035, 0.75]} m={w} r={0.01} /><RBox p={[0.5, 0.37, 0]} a={[0.42, 0.66, 0.62]} m={col('#E8E6DE', 0.5)} r={0.01} />{[0.6, 0.41, 0.16].map((y, i) => <group key={y}><RBox p={[0.5, y, 0.315]} a={[0.39, i === 2 ? 0.27 : 0.17, 0.018]} m={w} r={0.006} /><Bend at={[[0.42, y + 0.02, 0.326], [0.43, y + 0.02, 0.35], [0.57, y + 0.02, 0.35], [0.58, y + 0.02, 0.326]]} r={0.006} tension={0.1} m={col('#C4C9CC', 0.28, 0.8, 1.6)} /></group>)}<RBox p={[0.5, 0.02, 0]} a={[0.38, 0.04, 0.58]} m={leg} r={0.006} />
    {[-0.3, 0.3].map((z) => <RBox key={z} p={[-0.69, 0.36, z]} a={[0.045, 0.72, 0.045]} m={leg} r={0.008} />)}<RBox p={[-0.69, 0.03, 0]} a={[0.045, 0.04, 0.6]} m={leg} r={0.008} /><RBox p={[-0.2, 0.5, -0.31]} a={[0.98, 0.4, 0.018]} m={w} r={0.005} />
    {!tidy && <><group position={[-0.5, 0.753, 0.1]} rotation-y={0.15}>{[0, 1, 2, 3, 4].map((i) => <RBox key={i} p={[rnd(i) * 0.012, 0.004 + i * 0.006, rnd(i + 3) * 0.012]} a={[0.21, 0.005, 0.297]} m={col(i === 3 ? '#F2D27A' : '#FBFAF4', 0.9)} r={0.001} rot={[0, (rnd(i) - 0.5) * 0.12, 0]} />)}<Sheet p={[0, 0.0325, 0]} w={0.19} h={0.27} r={[-Math.PI / 2, 0, -0.02]} m={tm(K + 'page', ct(K + 'page', 256, 360, (g, r) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#22303A'; g.fillRect(20, 22, 130, 14); for (let i = 0; i < 18; i++) { g.fillStyle = '#A8AEB4'; g.fillRect(20, 56 + i * 15, 120 + r() * 96, 5); } }), { rough: 0.9, noBump: true })} /></group>
      <Turned p={[0.42, 0.753, 0.2]} line={[[0, 0], [0.038, 0], [0.041, 0.005], [0.041, 0.095], [0.037, 0.097], [0.036, 0.075], [0, 0.075]]} m={col('#E2602F', 0.25, 0, 1.4)} /><mesh position={[0.466, 0.803, 0.2]} material={col('#E2602F', 0.25, 0, 1.4)} castShadow><torusGeometry args={[0.026, 0.006, 10, 24]} /></mesh><Turned p={[0.42, 0.827, 0.2]} line={[[0.036, 0], [0, 0.001]]} m={col('#3A2014', 0.3)} />
      <Turned p={[0.6, 0.753, -0.2]} line={[[0, 0], [0.04, 0], [0.042, 0.1], [0.037, 0.1], [0.035, 0.01], [0, 0.01]]} m={col('#2E3438', 0.5)} />{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0.6 + Math.sin(i * 1.6) * 0.017, 0.84, -0.2 + Math.cos(i * 1.6) * 0.017]} rotation={[Math.cos(i * 1.6) * 0.2, 0, -Math.sin(i * 1.6) * 0.2]} material={col(['#C8322A', '#F2B51E', '#2E6AA8', '#17191B'][i], 0.4)} castShadow><cylinderGeometry args={[0.0038, 0.0038, 0.16, 8]} /></mesh>)}</>}
  </group>;
};
export default Model;
