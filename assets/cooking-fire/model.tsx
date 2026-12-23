// Three-legged pot on a fire
import React, { useMemo } from 'react';
import { V3, tm, rnd, lerp, col } from '../../kit/core';
import { Bend, Turned, Many, lump } from '../../kit/shapes';
import { bark } from '../../kit/surfaces';

const K = 'cooking-fire_';
const Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const iron = tm(K + 'iron', null, { color: '#1C1C1E', rough: 0.62, metal: 0.4 }), stone = useMemo(() => lump(0.18, 5, 2), []), flame = (c: string, e: number) => tm(K + c, null, { color: c, emissive: c, emi: e, rough: 1 });
  return <group position={p}>
    <mesh position={[0, 0.012, 0]} material={col('#6E645A', 1)} receiveShadow><cylinderGeometry args={[0.55, 0.62, 0.02, 30]} /></mesh>
    <Many n={11} g={stone} m={col('#8C7A6A', 0.95)} tint={(i) => ['#FFFFFF', '#CFC4B8', '#A89C90'][i % 3]} put={(i, o) => { const a = i * 0.571; o.position.set(Math.sin(a) * 0.52, 0.1, Math.cos(a) * 0.52); o.rotation.set(i, i * 2, 0); o.scale.setScalar(lerp(0.08, 0.125, rnd(i))); }} />
    {[0.2, 1.3, 2.35, 3.4, 4.5, 5.4].map((a, i) => <group key={i} rotation-y={a}><mesh position={[0, 0.125, 0.36]} rotation-x={Math.PI / 2 - 0.16} material={i % 2 ? bark('#5A4030') : bark('#7A5A40')} castShadow><cylinderGeometry args={[0.026, 0.036, 0.62, 9]} /></mesh></group>)}
    <Many n={34} g={stone} m={flame('#FF5A1E', 2.2)} tint={(i) => ['#FFFFFF', '#FF9A5A', '#5A3A34'][i % 3]} put={(i, o) => { const a = rnd(i) * 6.28, d = rnd(i + 0.5) * 0.22; o.position.set(Math.sin(a) * d, 0.045, Math.cos(a) * d); o.scale.setScalar(0.034); }} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <mesh key={i} position={[Math.sin(i * 0.9) * 0.15, 0.13, Math.cos(i * 0.9) * 0.15]} rotation={[Math.cos(i) * 0.2, 0, -Math.sin(i) * 0.2]} material={flame(i % 2 ? '#FFC23A' : '#FF7A22', 1.7)}><coneGeometry args={[0.045, 0.16 + (i % 3) * 0.05, 9]} /></mesh>)}
    <Turned p={[0, 0.26, 0]} line={[[0, 0], [0.12, 0.012], [0.22, 0.075], [0.26, 0.17], [0.235, 0.265], [0.2, 0.31], [0.22, 0.345], [0.235, 0.35], [0.235, 0.365], [0.16, 0.395], [0.03, 0.415], [0.03, 0.44], [0, 0.445]]} m={iron} sides={36} />
    {[0, 1, 2].map((i) => <Bend key={i} at={[[Math.sin(i * 2.09) * 0.17, 0.31, Math.cos(i * 2.09) * 0.17], [Math.sin(i * 2.09) * 0.22, 0.15, Math.cos(i * 2.09) * 0.22], [Math.sin(i * 2.09) * 0.25, 0.012, Math.cos(i * 2.09) * 0.25]]} r={0.02} m={iron} />)}
    <Bend at={[[-0.235, 0.56, 0], [-0.3, 0.6, 0], [-0.2, 0.86, 0], [0, 0.95, 0], [0.2, 0.86, 0], [0.3, 0.6, 0], [0.235, 0.56, 0]]} r={0.009} m={iron} />
  </group>;
};
export default Model;
