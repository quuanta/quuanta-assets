// Date palm
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd, lerp, col } from '../../kit/core';
import { Turned, Shape, lump } from '../../kit/shapes';
import { bark } from '../../kit/surfaces';

const K = 'palm-tree_';
const frond = (droop: number) => { const g = new THREE.PlaneGeometry(0.7, 3, 6, 16).translate(0, 1.5, 0), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), u = a.getY(i) / 3, bend = u * droop; a.setXYZ(i, x, (Math.sin(bend) / droop) * 3 - Math.abs(x) * 0.6, ((1 - Math.cos(bend)) / droop) * 3); } g.computeVertexNormals(); return g; };
const feather = () => tm(K + 'leaf', ct(K + 'leaf', 256, 768, (g, r) => { g.clearRect(0, 0, 256, 768); for (let i = 0; i < 62; i++) { const y = 750 - i * 12, l = 122 * Math.sin(Math.min(1, (i + 6) / 40) * 1.57) * (i > 38 ? 1 - (i - 38) / 28 : 1); for (const s of [-1, 1]) { g.strokeStyle = ['#6E8A3A', '#87A24A', '#58742E'][Math.floor(r() * 3)]; g.lineWidth = 6; g.beginPath(); g.moveTo(128, y); g.quadraticCurveTo(128 + s * l * 0.6, y - 24, 128 + s * l, y - 62); g.stroke(); } } g.strokeStyle = '#B49A58'; g.lineWidth = 9; g.beginPath(); g.moveTo(128, 768); g.lineTo(128, 24); g.stroke(); }), { rough: 0.7, alpha: 0.4, side: THREE.DoubleSide, noBump: true });
const Model: React.FC<{ p?: V3; seed?: number; high?: number }> = ({ p = [0, 0, 0], seed = 1, high = 6 }) => {
  const green = feather(), rings = useMemo(() => Array.from({ length: 40 }, (_, i) => [[0.215 - i * 0.0012, (i / 40) * high], [0.185 - i * 0.0012, ((i + 0.85) / 40) * high]] as [number, number][]).flat(), [high]);
  const A = useMemo(() => frond(1.3), []), B = useMemo(() => frond(1.9), []), C = useMemo(() => frond(2.3), []);
  return <group position={p}>
    <Turned line={[[0.34, 0], [0.26, 0.2], ...rings]} m={bark('#8A6E50')} sides={18} />
    <Shape g={lump(0.12, seed, 2)} m={bark('#6E5236')} p={[0, high, 0]} s={[0.36, 0.4, 0.36]} />
    {[A, B, C].flatMap((g, k) => Array.from({ length: 9 }, (_, i) => { const turn = ((i + k / 3) / 9) * 6.283 + rnd(seed + i + k * 20) * 0.3; return <group key={k + '_' + i} position={[0, high + 0.2 - k * 0.12, 0]} rotation-y={turn}><group rotation-x={[0.28, 0.72, 1.05][k] + rnd(i + k * 9 + seed) * 0.2}><Shape g={g} m={green} s={lerp(0.85, 1.05, rnd(i * 3 + k))} /></group></group>; }))}
    {Array.from({ length: 5 }, (_, i) => <Shape key={i} g={lump(0.25, i, 2)} m={col('#C8862E', 0.6)} p={[Math.cos(i * 1.26) * 0.4, high - 0.35, Math.sin(i * 1.26) * 0.4]} s={[0.13, 0.3, 0.13]} />)}
  </group>;
};
export default Model;
