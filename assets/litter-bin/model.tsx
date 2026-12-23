// Street litter bin
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, col } from '../../kit/core';
import { Post, Turned, Shape, Many, lump } from '../../kit/shapes';

const Model: React.FC<{ p?: V3; color?: string }> = ({ p = [0, 0, 0], color = '#2F6B4C' }) => {
  const m = col(color, 0.5, 0.2), slat = useMemo(() => new THREE.BoxGeometry(0.052, 0.68, 0.014), []);
  return <group position={p}>
    <Post p={[0, 0, 0]} h={0.05} top={0.2} m={col('#3A3F42', 0.6, 0.3)} /><Post p={[0, 0.05, 0]} h={0.7} top={0.19} m={col('#1E2224', 0.8)} />
    <Many n={20} g={slat} m={m} put={(i, o) => { const a = (i / 20) * 6.283; o.position.set(Math.sin(a) * 0.225, 0.42, Math.cos(a) * 0.225); o.rotation.y = a; }} />
    {[0.12, 0.72].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2} material={m} castShadow><torusGeometry args={[0.235, 0.014, 8, 40]} /></mesh>)}
    {[0, 1, 2].map((i) => <Post key={i} p={[Math.sin(i * 2.09) * 0.21, 0.74, Math.cos(i * 2.09) * 0.21]} h={0.2} top={0.011} m={m} />)}
    <Turned line={[[0.25, 0.92], [0.255, 0.945], [0.21, 1.01], [0.11, 1.055], [0, 1.065]]} m={m} />
    <Shape g={lump(0.3, 4, 2)} m={col('#E8E2D2', 0.8)} p={[0.03, 0.75, 0.05]} s={[0.12, 0.07, 0.1]} />
  </group>;
};
export default Model;
