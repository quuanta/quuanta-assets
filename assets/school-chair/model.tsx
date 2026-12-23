// Plastic school chair on steel legs. It faces +z.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, col, lerp } from '../../kit/core';
import { Bend, Turned, Shape } from '../../kit/shapes';

const K = 'schoolchair_';
const Model: React.FC<{ p?: V3; color?: string }> = ({ p = [0, 0, 0], color = '#2A4E8E' }) => {
  const steel = col('#C8CED1', 0.2, 0.85, 1.8), plastic = tm(K + color, null, { color, rough: 0.42, env: 1.2, side: THREE.DoubleSide });
  const shell = useMemo(() => { const line = new THREE.CatmullRomCurve3([[0, 0.4, 0.2], [0, 0.43, 0.15], [0, 0.42, 0], [0, 0.425, -0.12], [0, 0.48, -0.19], [0, 0.6, -0.215], [0, 0.78, -0.25]].map((v) => new THREE.Vector3(...(v as V3)))), g = new THREE.PlaneGeometry(1, 1, 18, 40), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const v = 0.5 - q.getY(i), s = q.getX(i) * 2, c = line.getPointAt(v), end = Math.max(0, Math.abs(v - 0.5) * 2 - 0.82) / 0.18, waist = 1 - 0.16 * Math.exp(-(((v - 0.62) / 0.09) ** 2)), half = lerp(0.2, 0.19, v) * waist * Math.sqrt(1 - 0.55 * end * end), dish = s * s; q.setXYZ(i, s * half, c.y + dish * 0.016 * (1 - v), c.z + dish * 0.045 * v); } g.computeVertexNormals(); return g; }, []);
  return <group position={p}><Shape g={shell} m={plastic} /><Shape g={shell} m={plastic} p={[0, -0.007, -0.004]} />
    {[1, -1].map((s) => <group key={s}><Bend at={[[s * 0.2, 0.012, 0.23], [s * 0.165, 0.38, 0.15], [s * 0.15, 0.405, 0.1], [s * 0.15, 0.405, -0.06], [s * 0.165, 0.37, -0.12], [s * 0.2, 0.012, -0.23]]} r={0.0105} m={steel} tension={0.3} />{[0.23, -0.23].map((z) => <Turned key={z} p={[s * 0.2, 0, z]} line={[[0.014, 0], [0.018, 0.01], [0.013, 0.03]]} m={col('#26292B', 0.8)} />)}</group>)}
    <Bend at={[[-0.15, 0.402, 0.08], [0, 0.402, 0.08], [0.15, 0.402, 0.08]]} r={0.009} m={steel} /><Bend at={[[-0.15, 0.402, -0.05], [0, 0.402, -0.05], [0.15, 0.402, -0.05]]} r={0.009} m={steel} /></group>;
};
export default Model;
