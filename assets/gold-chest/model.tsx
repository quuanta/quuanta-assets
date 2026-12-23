// A travelling chest thrown open, heaped with coins, bars and rings. It opens towards +z.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';
import { wood } from '../../kit/surfaces';
import { RBox, Bend, Many, lump, Shape } from '../../kit/shapes';

const Model: React.FC<{ p?: V3; color?: string; full?: number }> = ({ p = [0, 0, 0], color = '#6E4526', full = 1 }) => {
  const w = wood(color, 0.75), dark = wood('#4A2C18', 0.8), iron = tm('gold-chest_iron', null, { color: '#4B4744', rough: 0.5, metal: 0.7, env: 1.6 }), gold = tm('gold-chest_gold', null, { color: '#F0B52C', rough: 0.24, metal: 0.82, env: 3 }), old = tm('gold-chest_old', null, { color: '#D99A22', rough: 0.34, metal: 0.8, env: 2.6 });
  const coin = useMemo(() => new THREE.LatheGeometry([[0, -0.004], [0.028, -0.004], [0.031, -0.002], [0.031, 0.006], [0.026, 0.006], [0.025, 0.003], [0, 0.003]].map(([x, y]) => new THREE.Vector2(x, y)), 20), []), heap = useMemo(() => lump(0.1, 9, 4), []), bar = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.045, 0); s.lineTo(0.045, 0); s.lineTo(0.03, 0.045); s.lineTo(-0.03, 0.045); return new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }).translate(0, 0, -0.1); }, []);
  const strap = (x: number) => <group key={x}><RBox p={[x, 0.25, 0.262]} a={[0.06, 0.44, 0.014]} r={0.006} m={iron} />{[0.09, 0.2, 0.31, 0.42].map((y) => <mesh key={y} position={[x, y, 0.272]} material={iron} castShadow><sphereGeometry args={[0.011, 10, 8]} /></mesh>)}<mesh position={[x, 0.47, -0.27]} rotation={[-1.05, 0, 0]} material={iron}><boxGeometry args={[0.06, 0.02, 0.03]} /></mesh></group>;
  const lid = useMemo(() => new THREE.CylinderGeometry(0.255, 0.255, 0.93, 30, 1, true, 0, Math.PI), []), inside = useMemo(() => { const m = dark.clone(); m.side = THREE.BackSide; return m; }, [dark]);
  return <group position={p}>
    {[-0.4, 0.4].flatMap((x) => [-0.2, 0.2].map((z) => <RBox key={x + '_' + z} p={[x, 0.03, z]} a={[0.08, 0.06, 0.08]} r={0.015} m={dark} />))}
    <RBox p={[0, 0.08, 0]} a={[0.96, 0.05, 0.54]} r={0.012} m={dark} />{[0.15, 0.27, 0.39].map((y) => <group key={y}><RBox p={[0, y, 0.24]} a={[0.94, 0.117, 0.035]} r={0.009} m={w} /><RBox p={[0, y, -0.24]} a={[0.94, 0.117, 0.035]} r={0.009} m={w} />{[-0.455, 0.455].map((x) => <RBox key={x} p={[x, y, 0]} a={[0.035, 0.117, 0.45]} r={0.009} m={w} />)}</group>)}
    <RBox p={[0, 0.455, 0.243]} a={[0.98, 0.03, 0.05]} r={0.01} m={iron} /><RBox p={[0, 0.455, -0.243]} a={[0.98, 0.03, 0.05]} r={0.01} m={iron} />{[-0.32, 0, 0.32].map(strap)}
    <RBox p={[0, 0.4, 0.282]} a={[0.13, 0.14, 0.02]} r={0.02} m={gold} /><mesh position={[0, 0.41, 0.293]} material={iron}><cylinderGeometry args={[0.014, 0.014, 0.02, 12]} /></mesh>
    <group position={[0, 0.47, -0.26]} rotation-x={-1.95}><mesh position={[0, 0, 0.26]} rotation={[0, 0, Math.PI / 2]} scale={[0.8, 1, 1]} material={w} castShadow receiveShadow><cylinderGeometry args={[0.26, 0.26, 0.94, 30, 1, true, 0, Math.PI]} /></mesh><mesh geometry={lid} position={[0, 0, 0.26]} rotation={[0, 0, Math.PI / 2]} scale={[0.76, 1, 1]} material={inside} />{[-0.468, 0.468].map((x) => <mesh key={x} position={[x, 0, 0.26]} rotation={[0, 0, Math.PI / 2]} scale={[0.8, 1, 1]} material={w} castShadow><cylinderGeometry args={[0.262, 0.262, 0.03, 30, 1, false, 0, Math.PI]} /></mesh>)}<RBox p={[0, 0.005, 0.51]} a={[0.97, 0.03, 0.035]} r={0.008} m={iron} />{[-0.32, 0, 0.32].map((x) => <mesh key={x} position={[x, 0, 0.26]} rotation={[0, 0, Math.PI / 2]} scale={[0.8, 1, 1]} material={iron} castShadow><cylinderGeometry args={[0.268, 0.268, 0.06, 30, 1, true, 0, Math.PI]} /></mesh>)}</group>
    {[-1, 1].map((s) => <Bend key={s} at={[[s * 0.475, 0.33, 0.08], [s * 0.53, 0.27, 0.06], [s * 0.53, 0.27, -0.06], [s * 0.475, 0.33, -0.08]]} r={0.012} m={iron} />)}
    {full <= 0 ? <Many n={3} g={coin} m={gold} put={(i, o) => { o.position.set([-0.16, 0.12, 0.17][i], 0.112 + (i === 2 ? 0.008 : 0), [0.06, 0.02, 0.05][i]); o.rotation.set(i === 2 ? 0.25 : 0, i, 0); }} /> : <>
    <Shape g={heap} m={old} p={[0, 0.4, 0]} s={[0.44, 0.19 * full, 0.22]} />
    <Many n={420} g={coin} m={gold} tint={(i) => ['#FFFFFF', '#FFE9B0', '#F2D088'][i % 3]} put={(i, o) => { const u = rnd(i) * Math.PI * 2, r = Math.sqrt(rnd(i + 0.2)); o.position.set(Math.cos(u) * r * 0.42, 0.405 + 0.195 * full * Math.sqrt(Math.max(0, 1 - r * r)) + rnd(i + 0.5) * 0.012, Math.sin(u) * r * 0.2); o.rotation.set((rnd(i + 0.3) - 0.5) * 1.3, rnd(i + 0.7) * 6, (rnd(i + 0.9) - 0.5) * 1.3 - Math.cos(u) * r * 0.5); }} />
    <Many n={34} g={coin} m={gold} put={(i, o) => { o.position.set((rnd(i) - 0.5) * 1.25, 0.006 + (i % 4 === 0 ? 0.01 : 0), 0.36 + rnd(i + 0.4) * 0.3); o.rotation.set(i % 4 === 0 ? 0.2 : 0, rnd(i) * 6, 0); }} />
    <Many n={9} g={bar} m={gold} put={(i, o) => { o.position.set([-0.2, -0.07, 0.24, 0.12, -0.28, 0.02, 0.3, 0.44, 0.56][i], i > 6 ? 0.006 : 0.55 + [0, 0.02, -0.03, 0.01, -0.05, 0.04, -0.08][i], [0.03, 0.06, 0.02, 0.09, -0.02, -0.03, 0.08, 0.42, 0.5][i]); o.rotation.set(i > 6 ? 0 : (rnd(i) - 0.5) * 0.7, rnd(i + 0.3) * 3, i > 6 ? 0 : (rnd(i + 0.6) - 0.5) * 0.6); }} />
    </>}
  </group>;
};
export default Model;
