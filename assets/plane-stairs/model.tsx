// Boarding stairs that roll up to a plane. The top is at +x.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Bend, Turned, Shape } from '../../kit/shapes';

const K = 'planestairs_', N = 16, TOP = 3.4;
const Model: React.FC<{ p?: V3; color?: string }> = ({ p = [0, 0, 0], color = '#F2F4F4' }) => {
  const body = tm(K + color, null, { color, rough: 0.4, metal: 0.1, env: 1.3 }), tread = tm(K + 'tread', ct(K + 'tread', 256, 128, (g) => { g.fillStyle = '#6A7076'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#8E959B'; for (let y = 0; y < 128; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < 256; x += 16) g.fillRect(x, y + 5, 9, 4); }), { rough: 0.5, metal: 0.4, bump: 2 }), dark = col('#23272A', 0.7), rail = col('#C9CED2', 0.25, 0.8, 1.8), edge = col('#F2C21E', 0.5);
  const X = (i: number) => -3.1 + (i / N) * 4.7, Y = (i: number) => 0.3 + (i / N) * (TOP - 0.3);
  const cheek = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-3.35, 0.2); s.lineTo(-2.9, 0.2); s.lineTo(1.75, TOP - 0.42); s.lineTo(3.1, TOP - 0.42); s.lineTo(3.1, TOP + 0.02); s.lineTo(1.6, TOP + 0.02); s.lineTo(-3.35, 0.5); return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 }); }, []);
  return <group position={p}>
    {[0.82, -0.87].map((z) => <Shape key={z} g={cheek} m={body} p={[0, 0, z]} />)}
    {Array.from({ length: N }, (_, i) => <group key={i}><RBox p={[X(i) + 0.15, Y(i) + 0.1, 0]} a={[0.33, 0.04, 1.64]} m={tread} r={0.01} /><RBox p={[X(i) + 0.005, Y(i) + 0.1, 0]} a={[0.035, 0.05, 1.64]} m={edge} r={0.008} /></group>)}
    <RBox p={[2.35, TOP, 0]} a={[1.5, 0.06, 1.66]} m={tread} r={0.015} /><RBox p={[3.13, TOP - 0.05, 0]} a={[0.14, 0.2, 1.8]} m={dark} r={0.06} />
    {[0.86, -0.86].map((z) => <group key={z}><Bend at={[[-3.2, 0.35, z], [-3.2, 1.25, z], [-2.9, 1.52, z], [1.6, TOP + 1.05, z], [3.05, TOP + 1.05, z], [3.08, TOP, z]]} r={0.028} m={rail} tension={0.1} /><Bend at={[[-3.2, 0.85, z], [-2.9, 1.0, z], [1.6, TOP + 0.55, z], [3.05, TOP + 0.55, z]]} r={0.018} m={rail} tension={0.1} />{[-1.9, -0.7, 0.5, 1.65, 2.4].map((x) => { const y = x < 1.6 ? 0.42 + ((x + 3.1) / 4.7) * (TOP - 0.3) : TOP; return <Bend key={x} at={[[x, y, z], [x, y + 0.5, z], [x, y + 1.04, z]]} r={0.018} m={rail} />; })}</group>)}
    <RBox p={[0.3, 0.55, 0]} a={[5.4, 0.2, 1.3]} m={body} r={0.05} /><RBox p={[0.3, 0.68, 0.66]} a={[4.6, 0.07, 0.02]} m={edge} r={0.005} /><RBox p={[-0.6, 0.82, 0]} a={[1.1, 0.4, 1.0]} m={dark} r={0.08} />
    {[[0.7, 0.4], [2.65, 0.4]].map(([x]) => [0.62, -0.62].map((z) => <Bend key={x + '' + z} at={[[x, 0.6, z], [x, x > 1 ? 1.8 : 1.4, z], [x, x > 1 ? TOP - 0.3 : 2.5, z]]} r={0.05} m={body} />))}
    <Bend at={[[0.7, 0.7, 0.62], [1.7, 1.7, 0.62], [2.65, 2.75, 0.62]]} r={0.03} m={rail} /><Bend at={[[0.7, 0.7, -0.62], [1.7, 1.7, -0.62], [2.65, 2.75, -0.62]]} r={0.03} m={rail} />
    {[-1.6, 2.4].map((x) => [0.72, -0.72].map((z) => <group key={x + '' + z} position={[x, 0.36, z]} rotation-x={Math.PI / 2}><Turned line={[[0.18, -0.11], [0.32, -0.12], [0.36, -0.07], [0.36, 0.07], [0.32, 0.12], [0.18, 0.11]]} m={col('#17181A', 0.9)} sides={32} /><mesh material={col('#E4E6E6', 0.4, 0.4)} castShadow><cylinderGeometry args={[0.19, 0.19, 0.18, 24]} /></mesh></group>))}
  </group>;
};
export default Model;
