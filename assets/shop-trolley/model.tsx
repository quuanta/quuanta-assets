// The shopping trolley of today: a deep tapered wire basket that slides into the next one, coloured handle, child-seat flap, four castors.
// Rolls toward +x, handle at -x (1.0 m). Nested trolleys stand 0.2 m apart. Photo: commons Einkaufswagen-2.jpg.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { RBox } from '../../kit/shapes';
import { Heap, Rod, wireM } from '../../kit/goods';
const K = 'shop-trolley1_', C = '#D4DAE0';
const ShopTrolley: React.FC<{ p?: V3; r?: number; c?: string; load?: number; seed?: number; spin?: number; flap?: number; wobble?: number }> = ({ p = [0, 0, 0], r = 0, c = '#E2602F', load = 0, seed = 0, spin = 0, flap = 0, wobble = 0 }) => {
  const st = tm(K + 'st', null, { color: C, rough: 0.25, metal: 0.65, env: 2.4 }), grip = tm(K + 'grip' + c, null, { color: c, rough: 0.4 }), tyre = tm(K + 'ty', null, { color: '#34363E', rough: 0.8 });
  // corners: back (handle side) is taller and wider than the front
  const B: V3[] = [[-0.36, 0.44, 0.22], [0.42, 0.52, 0.17], [0.5, 0.92, 0.21], [-0.4, 0.98, 0.27]];
  const geo = useMemo(() => { const m = (v: V3): V3 => [v[0], v[1], -v[2]], q: V3[][] = [B, [m(B[1]), m(B[0]), m(B[3]), m(B[2])], [B[1], m(B[1]), m(B[2]), B[2]], [B[0], m(B[0]), m(B[1]), B[1]]], P: number[] = [], U: number[] = [], I: number[] = []; q.forEach((v, i) => { v.forEach((x) => P.push(...x)); U.push(0, 0, 1, 0, 1, 1, 0, 1); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; }, []);
  return <group position={p} rotation={[0, r, 0]}>
    <mesh geometry={geo} material={wireM(18, 7, C, 6)} castShadow />
    <group position={[-0.4, 0.98, 0]} rotation={[0, 0, flap]}><mesh position={[0.02, -0.27, 0]} rotation={[0, Math.PI / 2, 0]} material={wireM(10, 6, C, 8)} castShadow><planeGeometry args={[0.47, 0.52]} /></mesh></group>
    {[-1, 1].map((q) => <group key={q}><Rod a={[-0.4, 0.98, q * 0.27]} b={[0.5, 0.92, q * 0.21]} m={st} /><Rod a={[-0.36, 0.44, q * 0.22]} b={[0.42, 0.52, q * 0.17]} m={st} /><Rod a={[-0.4, 0.98, q * 0.27]} b={[-0.36, 0.44, q * 0.22]} m={st} /><Rod a={[-0.36, 0.44, q * 0.22]} b={[-0.42, 0.17, q * 0.26]} r={0.015} m={st} /><Rod a={[-0.42, 0.17, q * 0.26]} b={[0.44, 0.17, q * 0.17]} r={0.015} m={st} /><Rod a={[0.42, 0.52, q * 0.17]} b={[0.36, 0.17, q * 0.18]} r={0.012} m={st} /><Rod a={[-0.4, 0.98, q * 0.27]} b={[-0.52, 1.02, q * 0.27]} r={0.015} m={st} />
      {[-0.4, 0.42].map((x) => <group key={x} position={[x, 0.066, q * (x < 0 ? 0.26 : 0.17)]} rotation={[0, x > 0 && q > 0 ? wobble : 0, 0]}><mesh material={tyre} castShadow><torusGeometry args={[0.046, 0.02, 10, 22]} /></mesh><mesh material={st} rotation={[Math.PI / 2, 0, spin]}><cylinderGeometry args={[0.036, 0.036, 0.03, 6]} /></mesh><RBox p={[0, 0.07, 0]} a={[0.05, 0.075, 0.06]} m={st} r={0.012} /></group>)}</group>)}
    <Rod a={[0.44, 0.17, -0.17]} b={[0.44, 0.17, 0.17]} r={0.013} m={st} /><Rod a={[0.5, 0.92, -0.21]} b={[0.5, 0.92, 0.21]} m={st} />
    <Rod a={[-0.52, 1.02, -0.28]} b={[-0.52, 1.02, 0.28]} r={0.022} m={grip} /><RBox p={[-0.52, 1.03, 0]} a={[0.05, 0.05, 0.26]} m={grip} r={0.015} />
    <group position={[0.06, 0.5, 0]}><Heap n={load} w={0.62} d={0.36} seed={seed} s={1.25} /></group>
  </group>;
};
export default ShopTrolley;
