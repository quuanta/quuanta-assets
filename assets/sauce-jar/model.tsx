import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

type M = THREE.Material;
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const jarTex = () => ct('jarLabel', 1024, 256, (g) => {
  g.fillStyle = '#C8281E'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#F8E8C8'; g.fillRect(0, 44, 1024, 176);
  for (const x of [256, 768]) { g.textAlign = 'center'; g.fillStyle = '#A81A14'; g.font = `900 66px ${F}`; g.fillText('KALAHARI', x, 116); g.fillText('HEAT', x, 176); g.fillStyle = '#2E5A34'; g.font = `800 24px ${F}`; g.fillText('MADE IN WINDHOEK', x, 208); }
});
const Jar: React.FC<{ p: V3; s?: number; spin?: number }> = ({ p, s = 1, spin = 0 }) => (
  <group position={p} rotation={[0, spin, 0]} scale={s}>
    <Cyl p={[0, 0.055, 0]} a={[0.04, 0.038, 0.11]} m={tm('sauce', null, { color: '#C22A12', rough: 0.12, env: 2.2 })} />
    <mesh position={[0, 0.052, 0]} rotation={[0, -Math.PI / 2, 0]} material={tm('jarLab', jarTex(), { rough: 0.7, noBump: true })} castShadow><cylinderGeometry args={[0.0412, 0.0396, 0.062, 32, 1, true]} /></mesh>
    <Cyl p={[0, 0.114, 0]} a={[0.034, 0.04, 0.01]} m={tm('jarGlass', null, { color: '#E8B8A0', rough: 0.08, env: 2.5 })} />
    <Cyl p={[0, 0.128, 0]} a={[0.037, 0.037, 0.022, 24]} m={tm('jarLid', null, { color: '#E0B04A', rough: 0.3, metal: 0.8, env: 2 })} />
  </group>
);

export default Jar;
