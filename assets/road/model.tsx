// Tar road with pavements
import React from 'react';
import { V3, tm } from '../../kit/core';
import { RBox } from '../../kit/shapes';
import { concrete } from '../../kit/surfaces';
import { photo } from '../../kit/photos';

const K = 'road_';
const Model: React.FC<{ p?: V3; length?: number; wide?: number; walk?: number; line?: boolean }> = ({ p = [0, 0, 0], length = 20, wide = 7, walk = 2.4, line = true }) => {
  const dash = Math.round(length / 4), tar = tm(K + length + wide, photo('asphalt_02'), { color: '#A6A6A8', rough: 0.95, rep: [length / 4, wide / 4], bump: 2 }), pave = tm(K + 'w' + length + walk, photo('brick_pavement_02'), { color: '#E6DCD0', rough: 0.9, rep: [length / 2.4, walk / 2.4], bump: 2 }), kerb = concrete('#D8D6D0', [length / 2, 0.2]), paint = tm(K + 'paint', null, { color: '#EDEBE2', rough: 0.85 }), yellow = tm(K + 'yellow', null, { color: '#E4B53A', rough: 0.85 });
  return <group position={p}>
    <mesh position={[0, 0.01, 0]} material={tar} receiveShadow><boxGeometry args={[length, 0.02, wide]} /></mesh>
    {line && Array.from({ length: dash }, (_, i) => <mesh key={i} position={[(i + 0.5) * (length / dash) - length / 2, 0.024, 0]} material={paint} receiveShadow><boxGeometry args={[2, 0.006, 0.12]} /></mesh>)}
    {[1, -1].map((s) => <group key={s}><mesh position={[0, 0.024, s * (wide / 2 - 0.25)]} material={yellow} receiveShadow><boxGeometry args={[length, 0.006, 0.1]} /></mesh>{Array.from({ length: Math.round(length) }, (_, i) => <RBox key={i} p={[i + 0.5 - length / 2, 0.075, s * (wide / 2 + 0.075)]} a={[0.985, 0.15, 0.15]} m={kerb} r={0.02} />)}<mesh position={[0, 0.07, s * (wide / 2 + 0.15 + walk / 2)]} material={pave} receiveShadow><boxGeometry args={[length, 0.14, walk]} /></mesh></group>)}
  </group>;
};
export default Model;
