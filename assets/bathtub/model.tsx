// A bath full of foam, seen from its long side. Whoever is in it is at z 0.
import React from 'react';
import { col, rnd, V3 } from '../../kit/core';
import { Bend, RBox, Turned } from '../../kit/shapes';

const Model: React.FC<{ p?: V3; color?: string; foam?: boolean }> = ({ p = [0, 0, 0], color = '#F4F6F6', foam = true }) => {
  const c = col(color, 0.3), brass = col('#D8A83C', 0.35, 0.3), f = col('#FFFFFF', 0.85);
  return <group position={p}>
    <RBox p={[0, 0.36, 0.34]} a={[1.62, 0.46, 0.09]} m={c} r={0.04} rot={[0.1, 0, 0]} /><RBox p={[0, 0.36, -0.34]} a={[1.62, 0.46, 0.09]} m={c} r={0.04} rot={[-0.1, 0, 0]} />{[-1, 1].map((x) => <RBox key={x} p={[x * 0.82, 0.37, 0]} a={[0.1, 0.48, 0.72]} m={c} r={0.045} rot={[0, 0, -x * 0.12]} />)}<RBox p={[0, 0.16, 0]} a={[1.6, 0.1, 0.7]} m={c} r={0.05} />
    <Bend at={[[-0.86, 0.6, 0.38], [0.86, 0.6, 0.38], [0.9, 0.6, 0], [0.86, 0.6, -0.38], [-0.86, 0.6, -0.38], [-0.9, 0.6, 0]]} r={0.045} m={c} closed tension={0.12} />
    {[-0.66, 0.66].flatMap((x) => [-0.26, 0.26].map((z) => <Turned key={x + '_' + z} p={[x, 0, z]} line={[[0, 0], [0.06, 0], [0.065, 0.04], [0.03, 0.07], [0.05, 0.14], [0, 0.15]]} m={brass} />))}
    <Bend at={[[0.98, 0.1, 0], [0.98, 0.7, 0], [0.92, 0.86, 0], [0.76, 0.84, 0], [0.74, 0.76, 0]]} r={0.026} m={brass} /><RBox p={[0.98, 0.72, 0]} a={[0.2, 0.035, 0.035]} m={brass} r={0.015} />
    {foam && Array.from({ length: 46 }, (_, i) => { const x = -0.72 + rnd(i * 3) * 1.44, z = 0.12 + rnd(i * 5 + 1) * 0.2, r = 0.05 + rnd(i * 7 + 2) * 0.075; return <mesh key={i} position={[x, 0.57 + rnd(i * 11) * 0.09, z]} material={f} castShadow receiveShadow><sphereGeometry args={[r, 20, 14]} /></mesh>; })}
  </group>;
};
export default Model;
