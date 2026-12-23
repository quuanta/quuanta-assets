// Hospital bed. The head end is at -x.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, col } from '../../kit/core';
import { RBox, Post, Bend, Turned, Shape } from '../../kit/shapes';
import { cloth } from '../../kit/surfaces';

const K = 'hospitalbed_', PI = Math.PI;
const Model: React.FC<{ p?: V3; blanket?: string; back?: number; rails?: boolean; made?: boolean }> = ({ p = [0, 0, 0], blanket = '#8FC1CE', back = 18, rails = true, made = true }) => {
  const white = tm(K + 'white', null, { color: '#F1F4F5', rough: 0.35, env: 1.3 }), steel = col('#C4CACE', 0.25, 0.75, 1.7), grey = col('#8C959B', 0.55, 0.2), blue = col('#3C7FA8', 0.45), black = col('#26292B', 0.85), sheet = cloth('#F6F7F5'), a = (back * PI) / 180;
  const board = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-0.46, 0); s.lineTo(0.46, 0); s.lineTo(0.46, 0.36); s.quadraticCurveTo(0.44, 0.52, 0.24, 0.54); s.lineTo(-0.24, 0.54); s.quadraticCurveTo(-0.44, 0.52, -0.46, 0.36); s.lineTo(-0.46, 0); const h = new THREE.Path(); h.moveTo(-0.2, 0.4); h.lineTo(-0.2, 0.46); h.lineTo(0.2, 0.46); h.lineTo(0.2, 0.4); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3 }); }, []);
  const cover = useMemo(() => { const g = new THREE.PlaneGeometry(1.12, 1.24, 40, 40).rotateX(-PI / 2), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i), over = Math.max(0, Math.abs(z) - 0.44), w = Math.sin(x * 23 + z * 4) * 0.006 + Math.sin(x * 9 - z * 14) * 0.006; q.setXYZ(i, x, w - over * 1.5, Math.sign(z) * Math.min(Math.abs(z), 0.44 + over * 0.12)); } g.computeVertexNormals(); return g; }, []);
  return <group position={p}>
    <Shape g={board} m={white} p={[-1.08, 0.52, 0]} r={[0, PI / 2, 0]} /><Shape g={board} m={white} p={[1.05, 0.42, 0]} r={[0, PI / 2, 0]} /><RBox p={[1.105, 0.62, 0]} a={[0.012, 0.13, 0.4]} m={blue} r={0.005} />
    <RBox p={[0, 0.44, 0]} a={[2.05, 0.07, 0.84]} m={grey} r={0.02} /><RBox p={[0, 0.24, 0]} a={[1.5, 0.09, 0.5]} m={white} r={0.03} />
    {[-0.55, 0.55].map((x) => [0.2, -0.2].map((z) => <Bend key={x + '' + z} at={[[x, 0.26, z], [x + 0.12, 0.34, z], [x + 0.22, 0.42, z]]} r={0.022} m={steel} />))}
    <RBox p={[0.35, 0.55, 0]} a={[1.36, 0.14, 0.88]} m={sheet} r={0.05} /><group position={[-0.3, 0.5, 0]} rotation-z={-a}><RBox p={[-0.36, 0.05, 0]} a={[0.76, 0.14, 0.88]} m={sheet} r={0.05} /><RBox p={[-0.52, 0.17, 0]} a={[0.38, 0.13, 0.6]} m={sheet} r={0.06} rot={[0, 0, -0.08]} /></group>
    {made && <><Shape g={cover} m={cloth(blanket)} p={[0.46, 0.638, 0]} /><RBox p={[-0.09, 0.645, 0]} a={[0.16, 0.025, 0.9]} m={sheet} r={0.012} /></>}
    {rails && [0.485, -0.485].map((z) => <group key={z}>{[[-0.72, -0.12], [0.08, 0.72]].map(([x0, x1], i) => <group key={i}><RBox p={[(x0 + x1) / 2, 0.86, z]} a={[x1 - x0 + 0.06, 0.05, 0.035]} m={black} r={0.017} /><RBox p={[(x0 + x1) / 2, 0.55, z]} a={[x1 - x0 + 0.02, 0.03, 0.025]} m={steel} r={0.01} />{[0, 0.33, 0.67, 1].map((u) => <Post key={u} p={[x0 + (x1 - x0) * u, 0.5, z]} h={0.35} top={0.01} m={steel} />)}</group>)}</group>)}
    {[-0.88, 0.88].map((x) => [0.36, -0.36].map((z) => <group key={x + '' + z}><Post p={[x, 0.13, z]} h={0.26} top={0.022} m={steel} /><RBox p={[x, 0.15, z]} a={[0.09, 0.05, 0.075]} m={white} r={0.02} /><group position={[x - 0.02, 0.075, z]} rotation-x={PI / 2}><Turned line={[[0.02, -0.024], [0.066, -0.024], [0.075, -0.012], [0.075, 0.012], [0.066, 0.024], [0.02, 0.024]]} m={black} /><mesh material={white}><cylinderGeometry args={[0.045, 0.045, 0.055, 20]} /></mesh></group></group>))}
    <RBox p={[-0.88, 0.24, 0]} a={[0.05, 0.05, 0.74]} m={steel} r={0.015} /><RBox p={[0.88, 0.24, 0]} a={[0.05, 0.05, 0.74]} m={steel} r={0.015} /><RBox p={[0.95, 0.16, 0]} a={[0.05, 0.03, 0.34]} m={col('#C83A2E', 0.5)} r={0.012} />
  </group>;
};
export default Model;
