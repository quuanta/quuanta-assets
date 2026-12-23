// Street grill made from an oil drum
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd, lerp, col } from '../../kit/core';
import { RBox, Bend, Shape, Many, lump } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'street-grill_';
const Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const steel = tm(K + 'steel', ct(K + 'steel', 512, 256, (g, r) => { g.fillStyle = '#4A4440'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? `rgba(150,84,44,${0.05 + r() * 0.16})` : `rgba(16,12,10,${0.05 + r() * 0.2})`; g.beginPath(); g.ellipse(r() * 512, r() * 256, 4 + r() * 26, 3 + r() * 12, r() * 3, 0, 7); g.fill(); } }), { rough: 0.75, metal: 0.4, side: THREE.DoubleSide }), bar = col('#8A8A88', 0.4, 0.7), stone = useMemo(() => lump(0.2, 3, 1), []);
  const meat = useMemo(() => lump(0.14, 8, 3), []), coal = tm(K + 'coal', null, { color: '#FFFFFF', emissive: '#FF4A12', emi: 0.35, rough: 1 });
  return <group position={p}>
    <mesh position={[0, 0.82, 0]} rotation={[0, 0, Math.PI / 2]} material={steel} castShadow receiveShadow><cylinderGeometry args={[0.29, 0.29, 0.9, 40, 1, true, Math.PI, Math.PI]} /></mesh>
    {[-0.45, 0.45].map((x) => <mesh key={x} position={[x, 0.82, 0]} rotation={[0, Math.PI / 2, Math.PI]} material={steel} castShadow><circleGeometry args={[0.29, 36, 0, Math.PI]} /></mesh>)}
    {[-0.36, 0.36].flatMap((x) => [1, -1].map((s) => <Bend key={x + '_' + s} at={[[x, 0.64, s * 0.2], [x * 1.08, 0.3, s * 0.27], [x * 1.12, 0, s * 0.33]]} r={0.017} m={steel} />))}
    <Many n={130} g={stone} m={coal} tint={(i) => ['#2A2422', '#F07A3A', '#1E1A18', '#4A3A34'][i % 4]} put={(i, o) => { o.position.set(lerp(-0.42, 0.42, rnd(i)), 0.74 + rnd(i + 0.2) * 0.03, lerp(-0.23, 0.23, rnd(i + 0.6))); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.033); }} />
    {Array.from({ length: 23 }, (_, i) => <mesh key={i} position={[-0.44 + i * 0.04, 0.835, 0]} rotation-x={Math.PI / 2} material={bar} castShadow><cylinderGeometry args={[0.0045, 0.0045, 0.62, 6]} /></mesh>)}{[-0.31, 0.31].map((z) => <mesh key={z} position={[0, 0.835, z]} rotation-z={Math.PI / 2} material={bar} castShadow><cylinderGeometry args={[0.008, 0.008, 0.96, 8]} /></mesh>)}
    {Array.from({ length: 13 }, (_, i) => <Shape key={i} g={meat} m={col(['#7A3A22', '#8E4A2A', '#6A2E1C'][i % 3], 0.45)} p={[-0.36 + (i % 5) * 0.17 + rnd(i) * 0.03, 0.855, -0.19 + Math.floor(i / 5) * 0.18]} r={[0, rnd(i + 0.4) * 2, 0]} s={[0.075, 0.018, 0.034]} />)}
    <RBox p={[0.62, 0.8, 0]} a={[0.34, 0.03, 0.5]} m={wood('#A87848', 0.7)} r={0.008} />{[-0.2, 0.2].map((z) => <Bend key={z} at={[[0.76, 0.79, z], [0.6, 0.66, z], [0.46, 0.6, z]]} r={0.01} m={steel} />)}<RBox p={[0.6, 0.822, 0.06]} a={[0.2, 0.014, 0.028]} m={bar} r={0.004} rot={[0, 0.5, 0]} />
  </group>;
};
export default Model;
