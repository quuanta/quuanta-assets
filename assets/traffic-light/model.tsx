// Traffic light
import React from 'react';
import * as THREE from 'three';
import { V3, tm, col } from '../../kit/core';
import { RBox, Post } from '../../kit/shapes';

const K = 'traffic-light_';
const Model: React.FC<{ p?: V3; on?: 'red' | 'amber' | 'green' }> = ({ p = [0, 0, 0], on = 'red' }) => {
  const grey = col('#7C858B', 0.45, 0.5), black = col('#17191B', 0.55), lamp = (c: string, lit: boolean) => tm(K + c + lit, null, { color: lit ? c : '#2A2C2E', emissive: c, emi: lit ? 2.6 : 0.06, rough: 0.25 });
  return <group position={p}>
    <Post p={[0, 0, 0]} h={0.12} top={0.14} foot={0.16} m={grey} /><Post p={[0, 0.1, 0]} h={3.7} top={0.055} m={grey} /><RBox p={[0, 3.2, 0.12]} a={[0.52, 1.24, 0.03]} m={col('#F4F4F0', 0.5)} r={0.012} /><RBox p={[0, 3.2, 0.125]} a={[0.46, 1.18, 0.035]} m={black} r={0.012} /><RBox p={[0, 3.2, 0.2]} a={[0.32, 1.02, 0.18]} m={black} r={0.04} />
    {(['red', 'amber', 'green'] as const).map((k, i) => <group key={k} position={[0, 3.52 - i * 0.32, 0.29]}><mesh rotation-x={Math.PI / 2} material={lamp(['#FF2A1E', '#FFB01E', '#22E05A'][i], on === k)}><cylinderGeometry args={[0.112, 0.112, 0.03, 28]} /></mesh><mesh rotation-x={Math.PI / 2} position={[0, 0.005, 0.09]} material={tm(K + 'hood', null, { color: '#17191B', rough: 0.6, side: THREE.DoubleSide })} castShadow><cylinderGeometry args={[0.128, 0.128, 0.2, 28, 1, true, Math.PI * 0.42, Math.PI * 1.16]} /></mesh></group>)}
    <RBox p={[0, 1.12, 0.075]} a={[0.12, 0.2, 0.07]} m={col('#F2B51E', 0.5)} r={0.02} /><mesh position={[0, 1.1, 0.115]} rotation-x={Math.PI / 2} material={col('#D8DCDE', 0.3, 0.7)}><cylinderGeometry args={[0.028, 0.028, 0.02, 16]} /></mesh>
  </group>;
};
export default Model;
