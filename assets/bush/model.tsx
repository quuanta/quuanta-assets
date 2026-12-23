// Dry country bush
import React from 'react';
import { V3, rnd, col } from '../../kit/core';
import { Bend } from '../../kit/shapes';
import { bark, sprig } from '../../kit/surfaces';
import { Crown } from '../../kit/plants';

const Model: React.FC<{ p?: V3; seed?: number; color?: string }> = ({ p = [0, 0, 0], seed = 1, color = '#76883F' }) => {
  const m = bark('#7A6248');
  return <group position={p}>
    {Array.from({ length: 9 }, (_, i) => { const a = i * 0.7 + rnd(i + seed), l = 0.3 + rnd(i * 3 + seed) * 0.4; return <Bend key={i} at={[[Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05], [Math.cos(a) * l * 0.5, 0.35, Math.sin(a) * l * 0.5], [Math.cos(a) * l, 0.75, Math.sin(a) * l]]} r={0.014} m={m} />; })}
    <Crown seed={seed} n={620} size={0.2} leaf={sprig(color, 0.42, 6)} inside={col('#46542A', 1)} blobs={Array.from({ length: 6 }, (_, i) => { const a = i * 1.05 + seed; return [Math.cos(a) * 0.36 * (i ? 1 : 0), 0.55 + rnd(seed + i * 2) * 0.35, Math.sin(a) * 0.36 * (i ? 1 : 0), 0.34, 0.27, 0.34] as [number, number, number, number, number, number]; })} />
  </group>;
};
export default Model;
