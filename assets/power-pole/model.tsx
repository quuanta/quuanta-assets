import React from 'react';
import * as THREE from 'three';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { V3 } from '../../kit/core';

const plankTex = (key: string, base: string) => ct('plank_' + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let p = 0; p < 4; p++) {
    const y0 = p * 128; g.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.1})`; g.fillRect(0, y0, 512, 128);
    for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(50,30,15,${0.1 + r() * 0.2})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const yy = y0 + r() * 128; g.moveTo(0, yy); for (let x = 0; x <= 512; x += 24) g.lineTo(x, yy + Math.sin(x * 0.02 + k) * 4); g.stroke(); }
    g.fillStyle = 'rgba(20,10,5,0.75)'; g.fillRect(0, y0, 512, 3);
    if (r() < 0.7) { g.fillStyle = 'rgba(40,20,10,0.6)'; g.beginPath(); g.ellipse(r() * 512, y0 + 64, 10, 6, 0, 0, 7); g.fill(); }
  }
});
type M = THREE.Material;
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
const Pole: React.FC<{ x: number }> = ({ x }) => { const wood = tm('pole', plankTex('pole', '#7A5A40'), { rough: 0.95, rep: [1, 5] }); return <group position={[x, 0, -3.15]}><Cyl p={[0, 3.1, 0]} a={[0.09, 0.12, 6.2, 14]} m={wood} /><Box p={[0, 5.7, 0]} a={[0.09, 0.1, 1.5]} m={wood} />{[-0.6, 0, 0.6].map((z) => <group key={z}><Cyl p={[0, 5.82, z]} a={[0.03, 0.05, 0.14, 10]} m={col('#E8E8E4', 0.3)} /><Box p={[9, 5.88 - 0.12, z]} a={[18, 0.012, 0.012]} m={col('#1A1A1E')} /></group>)}</group>; };

export default Pole;
