// Goat
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { Post, Bend, Shape, lump, Many } from '../../kit/shapes';

const K = 'goat_';
const Model: React.FC<{ p?: V3; color?: string; patch?: string }> = ({ p = [0, 0, 0], color = '#F2EADC', patch = '#7A4A2E' }) => {
  const hide = (c: string) => tm(K + c, ct(K + 'hair', 256, 256, (g, r) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1500; i++) { g.strokeStyle = r() < 0.6 ? 'rgba(60,40,24,0.2)' : 'rgba(255,255,255,0.4)'; g.beginPath(); const x = r() * 256, y = r() * 256; g.moveTo(x, y); g.lineTo(x + 3, y + 14); g.stroke(); } }), { color: c, rough: 0.95, bump: 1.4 }), a = hide(color), b = hide(patch), horn = col('#5E5044', 0.6), body = useMemo(() => lump(0.05, 2, 4), []);
  return <group position={p}>
    <Shape g={body} m={a} p={[-0.06, 0.62, 0]} s={[0.41, 0.225, 0.185]} /><Shape g={body} m={b} p={[0.22, 0.65, 0]} s={[0.2, 0.225, 0.178]} /><Shape g={body} m={a} p={[-0.32, 0.62, 0]} s={[0.17, 0.2, 0.17]} />
    <Many n={420} g={useMemo(() => new THREE.ConeGeometry(0.007, 1, 4).translate(0, -0.5, 0), [])} m={a} tint={(i) => ['#FFFFFF', '#E8DCC8', '#F6EEE0'][i % 3]} put={(i, o) => { const x = lerp(-0.44, 0.02, rnd(i)), s = i % 2 ? 1 : -1, low = rnd(i + 0.4); o.position.set(x, lerp(0.6, 0.45, low), s * lerp(0.18, 0.12, low)); o.rotation.set(s * -0.12, 0, lerp(-0.25, 0.1, rnd(i + 0.7))); o.scale.set(1, lerp(0.08, 0.15, rnd(i + 0.2)), 1); }} />
    <mesh position={[0.42, 0.82, 0]} rotation-z={-0.62} material={b} castShadow><cylinderGeometry args={[0.075, 0.125, 0.36, 16]} /></mesh>
    <group position={[0.54, 0.98, 0]}><Shape g={body} m={b} s={[0.105, 0.09, 0.075]} /><mesh position={[0.11, -0.05, 0]} rotation-z={-2.05} material={b} castShadow><capsuleGeometry args={[0.048, 0.1, 6, 14]} /></mesh><Shape g={body} m={a} p={[0.175, -0.085, 0]} s={[0.038, 0.034, 0.038]} />
      {[1, -1].map((s) => <group key={s}><Bend at={[[-0.02, 0.07, s * 0.035], [-0.07, 0.17, s * 0.05], [-0.17, 0.21, s * 0.075], [-0.25, 0.17, s * 0.1]]} r={0.014} m={horn} /><Shape g={body} m={a} p={[-0.045, 0.02, s * 0.125]} r={[s * 0.35, 0.4 * s, 0]} s={[0.032, 0.014, 0.075]} /><mesh position={[0.045, 0.022, s * 0.066]} material={col('#D89A2E', 0.2)}><sphereGeometry args={[0.017, 14, 10]} /></mesh><mesh position={[0.05, 0.022, s * 0.078]} scale={[1.4, 0.55, 0.6]} material={col('#0E0A08', 0.2)}><sphereGeometry args={[0.009, 10, 8]} /></mesh></group>)}
      <mesh position={[0.12, -0.17, 0]} rotation-x={Math.PI} material={a} castShadow><coneGeometry args={[0.024, 0.13, 10]} /></mesh></group>
    {[[0.27, 0.1], [0.24, -0.1], [-0.33, 0.1], [-0.36, -0.1]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><Post p={[0, 0.3, 0]} h={0.24} top={0.06} foot={0.032} m={i < 2 ? b : a} /><Post p={[0, 0.045, 0]} h={0.27} top={0.03} foot={0.023} m={a} /><Post p={[0.006, 0, 0]} h={0.055} top={0.026} foot={0.034} m={horn} sides={10} /></group>)}
    <mesh position={[-0.49, 0.77, 0]} rotation-z={0.7} material={b} castShadow><coneGeometry args={[0.035, 0.15, 10]} /></mesh>
  </group>;
};
export default Model;
