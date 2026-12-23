// Donkey cart
import React from 'react';
import { V3, col } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
import { wood, bark } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const w = wood('#A0754A', 0.8), d = wood('#7E5A38', 0.85), steel = col('#6A625A', 0.6, 0.5), tyre: [number, number][] = [[0.17, -0.07], [0.25, -0.08], [0.295, -0.06], [0.305, 0], [0.295, 0.06], [0.25, 0.08], [0.17, 0.07]];
  return <group position={p}>
    {[-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].map((z) => <RBox key={z} p={[-0.2, 0.56, z]} a={[1.9, 0.035, 0.19]} m={w} r={0.008} />)}
    {[-0.62, 0.62].flatMap((z) => [0, 1].map((k) => <RBox key={z + '_' + k} p={[-0.2, 0.68 + k * 0.17, z]} a={[1.9, 0.15, 0.03]} m={k ? d : w} r={0.008} />))}{[-1.15, 0.75].flatMap((x) => [0, 1].map((k) => <RBox key={x + '_' + k} p={[x, 0.68 + k * 0.17, 0]} a={[0.03, 0.15, 1.24]} m={k ? w : d} r={0.008} />))}
    {[-1.1, -0.2, 0.7].flatMap((x) => [-0.65, 0.65].map((z) => <RBox key={x + '_' + z} p={[x, 0.75, z]} a={[0.06, 0.42, 0.04]} m={d} r={0.008} />))}
    {[-0.42, 0.42].map((z) => <Bend key={z} at={[[-1.1, 0.51, z], [0.6, 0.51, z], [1.6, 0.6, z * 0.95], [2.55, 0.78, z * 0.85]]} r={0.035} m={bark('#8A6A4A')} />)}
    <mesh position={[-0.2, 0.305, 0]} rotation-x={Math.PI / 2} material={steel} castShadow><cylinderGeometry args={[0.025, 0.025, 1.5, 12]} /></mesh>{[-0.3, 0.3].map((z) => <RBox key={z} p={[-0.2, 0.42, z]} a={[0.09, 0.22, 0.05]} m={steel} r={0.01} />)}
    {[-0.76, 0.76].map((z) => <group key={z} position={[-0.2, 0.305, z]} rotation-x={Math.PI / 2}><Turned line={tyre} m={col('#1D1D1F', 0.9)} sides={40} /><mesh material={col('#B8BCC0', 0.45, 0.6)} castShadow><cylinderGeometry args={[0.18, 0.18, 0.05, 32]} /></mesh>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[Math.sin(i * 1.257) * 0.07, 0, Math.cos(i * 1.257) * 0.07]} material={col('#3A3C3E', 0.5, 0.5)}><cylinderGeometry args={[0.013, 0.013, 0.075, 8]} /></mesh>)}</group>)}
    <Post p={[2.35, 0, 0.36]} h={0.75} top={0.02} m={bark('#8A6A4A')} />
  </group>;
};
export default Model;
