// Umbrella thorn tree
import React from 'react';
import { V3, rnd, lerp, col } from '../../kit/core';
import { Post, Bend } from '../../kit/shapes';
import { bark, sprig } from '../../kit/surfaces';
import { Crown } from '../../kit/plants';

const Model: React.FC<{ p?: V3; seed?: number; size?: number }> = ({ p = [0, 0, 0], seed = 1, size = 1 }) => {
  const trunk = bark('#7A6048'), leaf = sprig('#7E9448', 0.32, 8), dark = col('#4E6232', 1);
  const arms = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 6.283 + rnd(seed + i) * 0.7, l = lerp(1.5, 2.9, rnd(seed * 7 + i)); return [Math.cos(a) * l, lerp(4.1, 4.7, rnd(seed * 3 + i)), Math.sin(a) * l] as V3; });
  return <group position={p}>
    <group scale={size}>
      <Post p={[0, 0, 0]} h={1.75} top={0.17} foot={0.3} m={trunk} r={[0.05, 0, -0.06]} />
      {arms.map(([x, y, z], i) => <Bend key={i} at={[[0.1, 1.55, 0.06], [x * 0.35 + 0.05, 2.7, z * 0.35], [x * 0.75, 3.7, z * 0.75], [x, y, z]]} r={0.075 - i * 0.004} m={trunk} />)}
      {arms.map(([x, , z], i) => <Bend key={'t' + i} at={[[x * 0.35 + 0.05, 2.7, z * 0.35], [x * 0.3 - z * 0.3, 3.6, z * 0.3 + x * 0.3], [x * 0.4 - z * 0.55, 4.4, z * 0.4 + x * 0.55]]} r={0.035} m={trunk} />)}
      <Crown seed={seed} n={2600} size={0.4} leaf={leaf} inside={dark} blobs={[...arms.map(([x, y, z], i) => [x, y + 0.25, z, 1.25 + rnd(seed + i * 5) * 0.35, 0.36, 1.25] as [number, number, number, number, number, number]), [0, 4.85, 0, 1.9, 0.42, 1.9]]} />
    </group>
  </group>;
};
export default Model;
