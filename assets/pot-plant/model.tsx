// Pot plant with big leaves
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, rnd, lerp, col } from '../../kit/core';
import { Bend, Turned, Shape } from '../../kit/shapes';

const K = 'pot-plant_';
const leafShape = () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.12, -0.09, 0.24, 0.06, 0.19, 0.2); s.lineTo(0.09, 0.17); s.lineTo(0.175, 0.255); s.lineTo(0.08, 0.245); s.lineTo(0.135, 0.33); s.quadraticCurveTo(0.07, 0.4, 0, 0.46); s.quadraticCurveTo(-0.07, 0.4, -0.135, 0.33); s.lineTo(-0.08, 0.245); s.lineTo(-0.175, 0.255); s.lineTo(-0.09, 0.17); s.lineTo(-0.19, 0.2); s.bezierCurveTo(-0.24, 0.06, -0.12, -0.09, 0, 0); const g = new THREE.ShapeGeometry(s, 14), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, Math.abs(x) * 0.28 - y * y * 0.75); } g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; pot?: string; seed?: number }> = ({ p = [0, 0, 0], pot = '#C8693E', seed = 1 }) => {
  const L = useMemo(leafShape, []), green = (i: number) => tm(K + 'g' + (i % 3), null, { color: ['#2E7A42', '#3E8E4C', '#246A3A'][i % 3], rough: 0.36, env: 1.3, side: THREE.DoubleSide }), stem = col('#5A8A48', 0.6);
  return <group position={p}>
    <Turned line={[[0, 0], [0.13, 0], [0.135, 0.01], [0.175, 0.27], [0.195, 0.27], [0.2, 0.33], [0.18, 0.335], [0.165, 0.29], [0, 0.285]]} m={col(pot, 0.85)} sides={40} /><Turned p={[0, -0.0, 0]} line={[[0, 0.292], [0.168, 0.292]]} m={col('#2E2018', 1)} />
    {Array.from({ length: 13 }, (_, i) => { const a = i * 2.4 + seed, l = lerp(0.12, 0.4, ((i * 5) % 13) / 12), h = lerp(1.1, 0.5, ((i * 5) % 13) / 12), x = Math.sin(a) * l, z = Math.cos(a) * l; return <group key={i}><Bend at={[[x * 0.1, 0.28, z * 0.1], [x * 0.4, 0.28 + (h - 0.28) * 0.6, z * 0.4], [x, h, z]]} r={0.0075} m={stem} /><group position={[x, h, z]} rotation={[0, a, 0]}><Shape g={L} m={green(i)} r={[lerp(0.75, 1.5, rnd(i + seed)), 0, (rnd(i + 0.5) - 0.5) * 0.4]} s={lerp(0.68, 0.95, rnd(i * 2 + seed))} /></group></group>; })}
  </group>;
};
export default Model;
