// Harbour container crane
import React from 'react';
import * as THREE from 'three';
import { V3, tm, col } from '../../kit/core';
import { RBox, Bend } from '../../kit/shapes';

const K = 'harbour-crane_';
const Model: React.FC<{ p?: V3; color?: string; hold?: boolean }> = ({ p = [0, 0, 0], color = '#2E6AA8', hold = true }) => {
  const m = tm(K + color, null, { color, rough: 0.5, metal: 0.25 }), red = col('#D8402E', 0.5, 0.2), dark = col('#26292C', 0.6, 0.4), beam = (a: V3, b: V3, t: number, k: string, mm = m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize()); return <mesh key={k} position={A.clone().add(B).multiplyScalar(0.5)} quaternion={q} material={mm} castShadow receiveShadow><boxGeometry args={[t, t, d.length()]} /></mesh>; };
  return <group position={p}>
    {[-7, 7].map((x) => <group key={x}>{beam([x, 1.4, -8], [x, 30, -6], 1.1, 'a')}{beam([x, 1.4, 8], [x, 30, 6], 1.1, 'b')}{beam([x, 11, -7.4], [x, 11, 7.4], 0.9, 'c')}{beam([x, 11, -7.4], [x, 29, 5.9], 0.5, 'd')}{beam([x, 30, -6], [x, 30, 6], 1, 'e')}{beam([x, 30, 6], [x * 0.45, 44, 4], 0.7, 'f')}{beam([x, 30, -6], [x * 0.45, 44, 4], 0.45, 'g')}
      {[-8, 8].map((z) => <group key={z}><mesh position={[x, 1.15, z]} material={dark} castShadow><boxGeometry args={[3.6, 0.7, 0.9]} /></mesh>{[-1.35, -0.45, 0.45, 1.35].map((q) => <mesh key={q} position={[x + q, 0.42, z]} rotation-x={Math.PI / 2} material={col('#8A8E92', 0.4, 0.7)} castShadow><cylinderGeometry args={[0.42, 0.42, 0.4, 20]} /></mesh>)}</group>)}</group>)}
    {[-6, 6].map((z) => beam([-7, 30, z], [7, 30, z], 1, 'h' + z))}{[-7.6, 7.6].map((z) => beam([-7, 5, z], [7, 5, z], 0.8, 'i' + z))}{beam([-3.2, 44, 4], [3.2, 44, 4], 0.8, 'j')}
    {[-1.7, 1.7].map((x) => <group key={x}>{beam([x, 31.2, -20], [x, 31.2, 44], 0.9, 'k')}{beam([x * 1.3, 44, 4], [x, 31.8, 26], 0.22, 'l', dark)}{beam([x * 1.3, 44, 4], [x, 31.8, 41], 0.22, 'm', dark)}{beam([x * 1.3, 44, 4], [x, 31.8, -18], 0.22, 'n', dark)}</group>)}{Array.from({ length: 17 }, (_, i) => beam([-1.7, 31.2, -20 + i * 4], [1.7, 31.2, -20 + i * 4], 0.35, 'o' + i))}{Array.from({ length: 16 }, (_, i) => beam([i % 2 ? 1.7 : -1.7, 31.2, -20 + i * 4], [i % 2 ? -1.7 : 1.7, 31.2, -16 + i * 4], 0.2, 'p' + i))}
    <RBox p={[0, 33.2, -13]} a={[4.6, 3.2, 8]} m={col('#E8E6DE', 0.6)} r={0.2} /><RBox p={[0, 31.2, 43.6]} a={[4.4, 0.9, 0.9]} m={red} r={0.1} /><group position={[0, 0, 22]}><RBox p={[0, 30.4, 0]} a={[4.2, 0.7, 3.2]} m={dark} r={0.1} /><RBox p={[2.4, 28.7, 0]} a={[1.7, 2.1, 2.2]} m={col('#F2F0E8', 0.5)} r={0.15} /><RBox p={[2.4, 28.6, 0.35]} a={[1.74, 1.3, 1.6]} m={col('#1C2A32', 0.08, 0.4, 2.2)} r={0.1} />
      {[-1.6, 1.6].flatMap((x) => [-0.8, 0.8].map((z) => <Bend key={x + '_' + z} at={[[x, 30.2, z], [x * 1.2, 24, z], [x * 1.4, 18.3, z]]} r={0.035} m={dark} />))}<RBox p={[0, 18.1, 0]} a={[12.1, 0.4, 1.2]} m={col('#F2B51E', 0.5, 0.2)} r={0.05} />{hold && <RBox p={[0, 16.5, 0]} a={[12.19, 2.59, 2.44]} m={col('#C8782A', 0.55, 0.2)} r={0.05} />}</group>
    {Array.from({ length: 24 }, (_, i) => <RBox key={i} p={[-7.95, 2 + i * 1.18, 8 - i * 0.082]} a={[0.7, 0.05, 0.5]} m={dark} r={0.01} />)}
  </group>;
};
export default Model;
