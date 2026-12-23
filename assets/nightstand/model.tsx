// Bedside table with a lamp, a book, a glass of water and a clock.
import React from 'react';
import * as THREE from 'three';
import { col, tm, V3 } from '../../kit/core';
import { Post, RBox, Turned } from '../../kit/shapes';
import { cloth, wood } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; wood?: string; on?: boolean }> = ({ p = [0, 0, 0], wood: w0 = '#8A5630', on = true }) => {
  const w = wood(w0), d = wood('#' + new THREE.Color(w0).multiplyScalar(1.2).getHexString());
  return <group position={p}>
    <RBox p={[0, 0.34, 0]} a={[0.5, 0.42, 0.4]} m={w} r={0.02} /><RBox p={[0, 0.57, 0]} a={[0.56, 0.04, 0.45]} m={w} r={0.015} />{[0.25, 0.44].map((y) => <group key={y}><RBox p={[0, y, 0.2]} a={[0.42, 0.15, 0.02]} m={d} r={0.01} /><mesh position={[0, y, 0.225]} material={col('#D8B45A', 0.3, 0.6)}><sphereGeometry args={[0.018, 16, 12]} /></mesh></group>)}{[-0.2, 0.2].flatMap((x) => [-0.15, 0.15].map((z) => <Post key={x + '_' + z} p={[x, 0, z]} h={0.14} top={0.025} m={w} />))}
    <Turned p={[-0.1, 0.59, -0.05]} line={[[0, 0], [0.085, 0], [0.09, 0.02], [0.03, 0.05], [0.055, 0.12], [0.05, 0.19], [0.015, 0.24], [0.012, 0.32], [0, 0.32]]} m={col('#2E7A8C', 0.35)} /><mesh position={[-0.1, 0.97, -0.05]} material={on ? tm('nightstand_shade_on', null, { color: '#F6DCA6', emissive: '#FFC878', emi: 0.75, side: THREE.DoubleSide }) : cloth('#F0E0BC')} castShadow={!on}><cylinderGeometry args={[0.095, 0.17, 0.2, 28, 1, true]} /></mesh>
    <RBox p={[0.13, 0.605, 0.07]} a={[0.19, 0.03, 0.14]} m={cloth('#A83E4A')} r={0.005} rot={[0, 0.3, 0]} /><RBox p={[0.13, 0.632, 0.07]} a={[0.17, 0.024, 0.13]} m={cloth('#E8B03E')} r={0.005} rot={[0, -0.1, 0]} /><RBox p={[0.17, 0.65, -0.12]} a={[0.12, 0.12, 0.05]} m={col('#D9574A', 0.45)} r={0.03} /><mesh position={[0.17, 0.65, -0.092]} rotation-x={Math.PI / 2} material={col('#FFFDF4', 0.5)}><cylinderGeometry args={[0.042, 0.042, 0.006, 24]} /></mesh>
  </group>;
};
export default Model;
