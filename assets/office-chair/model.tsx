// Office chair on wheels
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, col } from '../../kit/core';
import { RBox, Post, Bend, Shape } from '../../kit/shapes';
import { cloth } from '../../kit/surfaces';

const pad = (w: number, h: number, t: number, curve: number) => { const s = new THREE.Shape(), r = 0.09; s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 6, curveSegments: 10 }), a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, a.getZ(i) + (a.getX(i) ** 2) * curve - Math.cos(a.getY(i) * 5) * 0.02); g.computeVertexNormals(); return g; };
const Model: React.FC<{ p?: V3; color?: string }> = ({ p = [0, 0, 0], color = '#2E3A44' }) => {
  const c = cloth(color), black = col('#1B1D1F', 0.5), steel = col('#B8BEC2', 0.25, 0.85, 1.8), S = useMemo(() => pad(0.44, 0.42, 0.035, 0), []), B = useMemo(() => pad(0.4, 0.5, 0.03, 0.55), []);
  return <group position={p}>
    {[0, 1, 2, 3, 4].map((i) => <group key={i} rotation-y={i * 1.257 + 0.3}><Bend at={[[0, 0.125, 0], [0, 0.115, 0.14], [0, 0.085, 0.3]]} r={0.02} m={black} />{[-0.018, 0.018].map((x) => <mesh key={x} position={[x, 0.03, 0.305]} rotation-z={Math.PI / 2} material={black} castShadow><cylinderGeometry args={[0.03, 0.03, 0.02, 20]} /></mesh>)}<Post p={[0, 0.045, 0.3]} h={0.045} top={0.012} m={black} /></group>)}
    <Post p={[0, 0.1, 0]} h={0.14} top={0.035} foot={0.045} m={black} /><Post p={[0, 0.2, 0]} h={0.22} top={0.018} m={steel} /><RBox p={[0, 0.425, 0]} a={[0.22, 0.04, 0.24]} m={black} r={0.012} /><Bend at={[[0.1, 0.425, 0.05], [0.2, 0.42, 0.05], [0.27, 0.41, 0.05]]} r={0.007} m={black} />
    <Shape g={S} m={c} p={[0, 0.465, 0]} r={[-Math.PI / 2, 0, 0]} /><Bend at={[[0, 0.42, -0.1], [0, 0.43, -0.27], [0, 0.55, -0.31], [0, 0.78, -0.3]]} r={0.021} m={black} /><Shape g={B} m={c} p={[0, 0.84, -0.27]} r={[-0.1, 0, 0]} />
    {[1, -1].map((s) => <group key={s}><Bend at={[[s * 0.17, 0.44, -0.02], [s * 0.27, 0.45, -0.02], [s * 0.285, 0.55, -0.02], [s * 0.285, 0.665, -0.02]]} r={0.014} m={black} /><RBox p={[s * 0.285, 0.68, 0.01]} a={[0.065, 0.03, 0.25]} m={black} r={0.014} /></group>)}
  </group>;
};
export default Model;
