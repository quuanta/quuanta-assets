// Weathered boulder
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, rnd } from '../../kit/core';
import { Shape, lump } from '../../kit/shapes';
import { photo } from '../../kit/photos';

const K = 'rock_';
const Model: React.FC<{ p?: V3; seed?: number; color?: string; chips?: boolean }> = ({ p = [0, 0, 0], seed = 1, color = '#D8AE88', chips = true }) => {
  const g = useMemo(() => { const x = lump(0.13, seed * 2.3, 4), a = x.attributes.position, n = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(rnd(seed + i) - 0.5, rnd(seed + i + 0.3) - 0.35, rnd(seed + i + 0.6) - 0.5).normalize()), v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); for (const f of n) { const d = v.dot(f) - 0.74; if (d > 0) v.addScaledVector(f, -d * 0.9); } a.setXYZ(i, v.x, Math.max(v.y, -0.42), v.z); } const flat = x.toNonIndexed(); x.computeVertexNormals(); flat.computeVertexNormals(); const N = flat.attributes.normal, I = x.index!, S = x.attributes.normal; for (let i = 0; i < N.count; i++) { const k = I.getX(i); N.setXYZ(i, N.getX(i) * 0.55 + S.getX(k) * 0.45, N.getY(i) * 0.55 + S.getY(k) * 0.45, N.getZ(i) * 0.55 + S.getZ(k) * 0.45); } return flat; }, [seed]), m = tm(K + color, photo('red_laterite_soil_stones'), { color, rough: 0.95, bump: 5, rep: [2, 2] });
  return <group position={p}>
    <Shape g={g} m={m} p={[0, 0.42 * 0.72, 0]} s={[1, 0.72, 0.8]} />
    {chips && [[0.95, 0.35, 0.2], [-0.8, 0.55, 0.13], [0.6, -0.75, 0.16], [1.2, 0.05, 0.09]].map(([x, z, s], i) => <Shape key={i} g={g} m={m} p={[x, s * 0.42, z]} r={[0, i * 1.7, 0]} s={s} />)}
  </group>;
};
export default Model;
