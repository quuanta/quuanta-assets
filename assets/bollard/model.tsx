import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';

type M = THREE.Material;
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
const Bollard: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><Cyl p={[0, 0.16, 0]} a={[0.13, 0.16, 0.32]} m={col('#F2C24A', 0.6, 0.2)} /><Cyl p={[0, 0.35, 0]} a={[0.2, 0.17, 0.1]} m={col('#D8A82E', 0.6, 0.2)} /></group>;

export default Bollard;
