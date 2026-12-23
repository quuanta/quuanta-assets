import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { Post, RBox, Turned } from '../../kit/shapes';

// 1.9 m high, as in the woods of Nara Park.
const K = 'toro_';
const Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const stone = tm(K + 'stone', ct(K + 'stone', 256, 256, (g, r) => { g.fillStyle = '#A8A498'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1500; i++) { const v = 110 + r() * 110; g.fillStyle = `rgba(${v},${v},${v - 12},0.35)`; g.fillRect(r() * 256, r() * 256, 1 + r() * 4, 1 + r() * 3); } for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(96,120,62,0.30)'; g.beginPath(); g.ellipse(r() * 256, r() * 256, 6 + r() * 20, 4 + r() * 12, 0, 0, 7); g.fill(); } }), { rough: 1, bump: 2 }), moss = col('#6E8448', 1), hole = col('#2A2620', 1);
  const cap = useMemo(() => { const g = new THREE.CylinderGeometry(0.1, 0.46, 0.26, 6, 5), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), r = Math.hypot(x, z), up = Math.max(0, (r - 0.36) / 0.1); a.setY(i, a.getY(i) + up * 0.05); } g.computeVertexNormals(); return g; }, []);
  return <group position={p}><RBox p={[0, 0.07, 0]} a={[0.78, 0.14, 0.78]} m={stone} r={0.03} /><Post p={[0, 0.14, 0]} h={0.16} top={0.26} foot={0.33} m={stone} sides={6} /><Turned line={[[0, 0.3], [0.17, 0.3], [0.15, 0.36], [0.145, 0.62], [0.17, 0.64], [0.17, 0.7], [0.145, 0.72], [0.15, 0.98], [0.18, 1.03], [0, 1.03]]} m={stone} /><Post p={[0, 1.03, 0]} h={0.13} top={0.33} foot={0.2} m={stone} sides={6} />
    <Post p={[0, 1.16, 0]} h={0.3} top={0.21} foot={0.21} m={stone} sides={6} />{[0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return <mesh key={i} position={[Math.sin(a) * 0.178, 1.31, Math.cos(a) * 0.178]} rotation-y={a} material={hole}><boxGeometry args={[0.105, 0.16, 0.03]} /></mesh>; })}
    <mesh geometry={cap} material={stone} position={[0, 1.58, 0]} castShadow receiveShadow /><mesh position={[0, 1.665, 0]} scale={[1, 0.3, 1]} material={moss}><sphereGeometry args={[0.235, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh><Turned line={[[0, 1.7], [0.1, 1.7], [0.11, 1.75], [0.07, 1.78], [0.09, 1.84], [0.05, 1.92], [0, 1.96]]} m={stone} /></group>;
};
export default Model;
void rnd; void lerp;
