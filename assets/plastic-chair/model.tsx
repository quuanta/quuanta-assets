// White plastic garden chair
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm } from '../../kit/core';
import { Bend, Shape } from '../../kit/shapes';

const K = 'plastic-chair_';
const back = () => { const s = new THREE.Shape(); s.moveTo(-0.24, 0); s.lineTo(0.24, 0); s.quadraticCurveTo(0.265, 0.3, 0.2, 0.43); s.quadraticCurveTo(0, 0.49, -0.2, 0.43); s.quadraticCurveTo(-0.265, 0.3, -0.24, 0); for (let i = 0; i < 6; i++) { const x = -0.16 + i * 0.064, h = new THREE.Path(); h.absellipse(x, 0.225, 0.013, 0.15, 0, Math.PI * 2, true, 0); s.holes.push(h); } const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3, curveSegments: 18 }), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, a.getZ(i) + x * x * 1.1 - y * 0.24 - y * y * 0.12); } g.computeVertexNormals(); return g; };
const seat = () => { const g = new THREE.BoxGeometry(0.47, 0.022, 0.44, 24, 1, 24), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, a.getY(i) - 0.028 * Math.cos(x * 6) * Math.cos(z * 5) - Math.max(0, z - 0.17) * 0.35); } g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; color?: string }> = ({ p = [0, 0, 0], color = '#F2F0E8' }) => {
  const m = tm(K + color, null, { color, rough: 0.42, side: THREE.DoubleSide }), B = useMemo(back, []), S = useMemo(seat, []);
  return <group position={p}>
    <Shape g={S} m={m} p={[0, 0.43, 0]} /><Shape g={B} m={m} p={[0, 0.42, -0.225]} />
    {[1, -1].map((s) => <group key={s}><Bend at={[[s * 0.275, 0, 0.27], [s * 0.255, 0.3, 0.235], [s * 0.255, 0.58, 0.225], [s * 0.27, 0.645, 0.17], [s * 0.275, 0.655, -0.08], [s * 0.225, 0.67, -0.27]]} r={0.021} m={m} /><Bend at={[[s * 0.255, 0, -0.31], [s * 0.235, 0.24, -0.255], [s * 0.225, 0.45, -0.22]]} r={0.021} m={m} /><Bend at={[[s * 0.235, 0.425, 0.21], [s * 0.24, 0.42, 0], [s * 0.23, 0.425, -0.21]]} r={0.016} m={m} /></group>)}<Bend at={[[-0.24, 0.395, 0.215], [0, 0.385, 0.225], [0.24, 0.395, 0.215]]} r={0.014} m={m} />
  </group>;
};
export default Model;
