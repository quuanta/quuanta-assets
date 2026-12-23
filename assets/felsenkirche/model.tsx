import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

const houseTex = (k: number) => ct('luHouse' + k, 512, 512, (g) => {
  const [w, tr] = ([['#2E7AC8', '#8A2A2A'], ['#F2C24A', '#FFFFFF'], ['#F08A2E', '#FFFFFF'], ['#E8707A', '#FFFFFF'], ['#7AC0B0', '#FFFFFF'], ['#F4E4C0', '#5A7A4A']] as const)[k];
  g.fillStyle = w; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(90,80,90,0.8)'; g.fillRect(0, 460, 512, 52);
  for (const [x, y] of [[70, 80], [220, 80], [370, 80], [70, 270], [370, 270]]) { g.fillStyle = tr; g.fillRect(x - 10, y - 10, 92, 130); g.fillStyle = '#2A3A50'; g.fillRect(x, y, 72, 110); g.fillStyle = tr; g.fillRect(x + 32, y, 8, 110); g.fillRect(x, y + 44, 72, 8); }
  g.fillStyle = tr; g.beginPath(); g.arc(256, 300, 50, Math.PI, 0); g.fill(); g.fillRect(206, 300, 100, 162); g.fillStyle = '#6A3A22'; g.beginPath(); g.arc(256, 302, 38, Math.PI, 0); g.fill(); g.fillRect(218, 302, 76, 160);
});
const gable = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; const s = new THREE.Shape(); s.moveTo(-0.58, 0); s.lineTo(0, 0.62); s.lineTo(0.58, 0); s.closePath(); g = new THREE.ExtrudeGeometry(s, { depth: 1.12, bevelEnabled: false }); g.translate(0, 0, -0.56); return g; }; })();
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Church: React.FC<{ p: V3; s: number }> = ({ p, s }) => (
  <group position={p} scale={s} rotation={[0, 0.4, 0]}>
    <mesh position={[0, 0.5, 0]} material={tm('fkW', houseTex(1), { rough: 0.8, noBump: true })}><boxGeometry args={[1.5, 1, 1]} /></mesh>
    <mesh position={[0, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.95, 1.1, 1.4]} geometry={gable()} material={col('#A83A4A', 0.7)} />
    <Box p={[-0.85, 0.95, 0.1]} a={[0.5, 1.9, 0.5]} m={col('#F0C24A', 0.8)} /><mesh position={[-0.85, 2.6, 0.1]} rotation={[0, Math.PI / 4, 0]} material={col('#5A3A4A', 0.7)}><coneGeometry args={[0.42, 1.5, 4]} /></mesh>
    <Box p={[-0.85, 3.5, 0.1]} a={[0.04, 0.4, 0.04]} m={col('#2A2A2E')} /><Box p={[-0.85, 3.55, 0.1]} a={[0.18, 0.04, 0.04]} m={col('#2A2A2E')} />
  </group>
);

export default Church;
