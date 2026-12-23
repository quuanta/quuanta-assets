// Standing lamp
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, col } from '../../kit/core';
import { Bend, Turned, Shape } from '../../kit/shapes';
import { cloth } from '../../kit/surfaces';

const K = 'floor-lamp_';
const shade = () => { const g = new THREE.CylinderGeometry(0.15, 0.24, 0.3, 120, 1, true), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const ang = Math.atan2(a.getX(i), a.getZ(i)), k = 1 + 0.022 * Math.sin(ang * 40); a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * k); } g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; lit?: boolean }> = ({ p = [0, 0, 0], lit = true }) => {
  const brass = col('#C89A48', 0.28, 0.8, 1.7), g = useMemo(shade, []);
  return <group position={p}>
    <Turned line={[[0, 0], [0.15, 0], [0.155, 0.015], [0.13, 0.03], [0.03, 0.045], [0.016, 0.08], [0.013, 0.7], [0.022, 0.72], [0.022, 0.74], [0.012, 0.76], [0.011, 1.4], [0, 1.4]]} m={brass} /><Shape g={g} m={tm(K + lit, null, { color: '#F6E4BE', rough: 0.95, emissive: '#FFC870', emi: lit ? 0.75 : 0, side: THREE.DoubleSide })} p={[0, 1.46, 0]} />
    {[[1.31, 0.241], [1.61, 0.151]].map(([y, r]) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2} material={cloth('#D8BE8A')} castShadow><torusGeometry args={[r, 0.006, 8, 60]} /></mesh>)}<mesh position={[0, 1.45, 0]} material={tm(K + 'bulb', null, { color: '#FFF6DC', emissive: '#FFE2A0', emi: lit ? 4 : 0.1 })}><sphereGeometry args={[0.04, 18, 14]} /></mesh><Bend at={[[0.06, 1.31, 0], [0.06, 1.24, 0], [0.06, 1.18, 0]]} r={0.0015} m={brass} /><mesh position={[0.06, 1.175, 0]} material={brass}><sphereGeometry args={[0.008, 12, 10]} /></mesh>
  </group>;
};
export default Model;
