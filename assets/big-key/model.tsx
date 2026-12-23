import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';

type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Key: React.FC<{ p: V3; r?: number }> = ({ p, r = 0 }) => { const m = tm('keyG', null, { color: '#F2C24A', rough: 0.25, metal: 0.7, env: 2.4, emissive: '#C88A1A', emi: 0.25 }); return <group position={p} rotation={[0, r, 0]} scale={1.5}><mesh material={m} castShadow><torusGeometry args={[0.07, 0.024, 12, 28]} /></mesh><Box p={[0, 0.17, 0]} a={[0.035, 0.2, 0.03]} m={m} /><Box p={[0.04, 0.25, 0]} a={[0.06, 0.03, 0.025]} m={m} /><Box p={[0.035, 0.19, 0]} a={[0.05, 0.03, 0.025]} m={m} /></group>; };

export default Key;
