// Round clay hut with a thatched roof
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd, lerp, col } from '../../kit/core';
import { Post, Turned, Many } from '../../kit/shapes';
import { bark, concrete } from '../../kit/surfaces';

const K = 'clay-hut_';
const Model: React.FC<{ p?: V3; seed?: number; band?: string }> = ({ p = [0, 0, 0], seed = 1, band = '#8A4A2E' }) => {
  const wall = tm(K + band, ct(K + band, 1024, 512, (g, r) => { g.fillStyle = '#B98458'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 900; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(90,50,24,0.12)' : 'rgba(244,214,170,0.14)'; g.lineWidth = lerp(3, 12, r()); const x = r() * 1024, y = r() * 512; g.beginPath(); g.arc(x, y, lerp(14, 46, r()), 0, 1.6); g.stroke(); } g.fillStyle = band; g.fillRect(0, 392, 1024, 120); for (let i = 0; i < 32; i++) { g.beginPath(); g.moveTo(i * 32, 394); g.lineTo(i * 32 + 16, 356); g.lineTo(i * 32 + 32, 394); g.fill(); } g.strokeStyle = 'rgba(50,24,10,0.45)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { let x = r() * 1024, y = r() * 380; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo((x += lerp(-14, 14, r())), (y += 12 + r() * 14)); g.stroke(); } }), { rough: 0.98, bump: 2 }), straw = useMemo(() => new THREE.CylinderGeometry(0.006, 0.013, 1, 4).translate(0, -0.5, 0), []), grass = tm(K + 'grass', null, { color: '#C2A060', rough: 1 });
  return <group position={p}>
    <mesh position={[0, 1.05, 0]} rotation-y={0.1} material={wall} castShadow receiveShadow><cylinderGeometry args={[1.62, 1.7, 2.1, 56, 1, true]} /></mesh><mesh position={[0, 0.02, 0]} material={concrete('#B89068', [2, 2])} receiveShadow><cylinderGeometry args={[1.95, 2.05, 0.05, 40]} /></mesh>
    <mesh position={[0, 0.8, 1.655]} rotation-x={-0.045} material={col('#120C08', 1)}><planeGeometry args={[0.72, 1.56]} /></mesh>{[-0.39, 0.39].map((x) => <Post key={x} p={[x, 0, 1.68]} h={1.62} top={0.045} foot={0.05} m={bark('#6E5236')} />)}<mesh position={[0, 1.62, 1.66]} rotation-z={Math.PI / 2} material={bark('#6E5236')} castShadow><cylinderGeometry args={[0.045, 0.045, 0.94, 10]} /></mesh>
    <mesh position={[0, 2.95, 0]} material={col('#8A6C3A', 1)} castShadow><coneGeometry args={[2.0, 2.02, 40, 1]} /></mesh>
    <Many n={5200} g={straw} m={grass} tint={(i) => ['#FFFFFF', '#E4CFA0', '#C8AA78', '#F4E4B8', '#A88C5C'][i % 5]} put={(i, o) => { const q = i + seed * 9999, u = Math.sqrt((i + 0.5) / 5200), a = rnd(q) * 6.283, rad = u * 1.95, y = 4.0 - u * 1.98; o.position.set(Math.sin(a) * rad, y + 0.05 + rnd(q + 0.5) * 0.04, Math.cos(a) * rad); o.rotation.set(-0.8 + lerp(-0.07, 0.07, rnd(q + 0.3)), a, lerp(-0.1, 0.1, rnd(q + 0.7)), 'YXZ'); o.scale.set(1.5, lerp(0.3, 0.6, rnd(q + 0.2)), 1.5); }} />
    <Turned p={[0, 3.75, 0]} line={[[0.32, 0], [0.24, 0.12], [0.2, 0.2], [0.24, 0.24], [0.17, 0.3], [0.1, 0.52], [0, 0.56]]} m={tm(K + 'cap', null, { color: '#A8874C', rough: 1 })} sides={18} />
  </group>;
};
export default Model;
