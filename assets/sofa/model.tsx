// Three-seat sofa
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { V3 } from '../../kit/core';
import { RBox, Post, Shape } from '../../kit/shapes';
import { wood, cloth } from '../../kit/surfaces';

const cushion = (w: number, h: number, d: number, puff: number) => { const g = new RoundedBoxGeometry(w, h, d, 8, Math.min(h, d) * 0.32), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = (a.getX(i) / w) * 2, y = (a.getY(i) / h) * 2, z = (a.getZ(i) / d) * 2, k = (1 - x * x) * puff; if (h < d) a.setY(i, a.getY(i) * (1 + k * (1 - z * z))); else a.setZ(i, a.getZ(i) * (1 + k * (1 - y * y))); } g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; color?: string; pillow?: string }> = ({ p = [0, 0, 0], color = '#3E6E72', pillow = '#E8A23A' }) => {
  const c = cloth(color), d = cloth('#' + new THREE.Color(color).multiplyScalar(0.8).getHexString()), S = useMemo(() => cushion(0.6, 0.18, 0.64, 0.3), []), B = useMemo(() => cushion(0.6, 0.44, 0.2, 0.35), []), P = useMemo(() => cushion(0.38, 0.38, 0.12, 0.9), []);
  return <group position={p}>
    <RBox p={[0, 0.23, 0]} a={[2.0, 0.22, 0.84]} m={d} r={0.05} /><RBox p={[0, 0.52, -0.36]} a={[2.0, 0.66, 0.18]} m={d} r={0.08} rot={[-0.08, 0, 0]} />{[-1.03, 1.03].map((x) => <group key={x}><RBox p={[x, 0.33, 0.02]} a={[0.19, 0.44, 0.86]} m={c} r={0.05} /><mesh position={[x, 0.56, 0.02]} rotation-x={Math.PI / 2} material={c} castShadow receiveShadow><capsuleGeometry args={[0.115, 0.68, 10, 26]} /></mesh></group>)}
    {[-0.61, 0, 0.61].map((x) => <group key={x}><Shape g={S} m={c} p={[x, 0.42, 0.08]} /><Shape g={B} m={c} p={[x, 0.67, -0.22]} r={[-0.16, 0, 0]} /></group>)}<Shape g={P} m={cloth(pillow)} p={[-0.7, 0.68, -0.03]} r={[-0.3, 0.3, 0.12]} /><Shape g={P} m={cloth('#F2E6CC', pillow, 6)} p={[0.72, 0.68, -0.03]} r={[-0.3, -0.25, -0.1]} />
    {[-0.95, 0.95].flatMap((x) => [-0.33, 0.33].map((z) => <Post key={x + '_' + z} p={[x, 0, z]} h={0.13} top={0.032} foot={0.02} m={wood('#6E4426')} />))}
  </group>;
};
export default Model;
