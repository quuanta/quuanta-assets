import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm, gm } from '../../kit/core';
import { ct } from '../../kit/core';
import { glowTex } from '../../kit/core';

const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
const ropeTex = () => ct('rope', 64, 64, (g) => { g.fillStyle = '#C8A264'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#7A5428'; g.lineWidth = 7; for (let k = -64; k < 128; k += 21) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 40, 64); g.stroke(); } });
const Rope: React.FC<{ pts: V3[]; r: number }> = ({ pts, r }) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  return <mesh material={tm('rope', ropeTex(), { rough: 0.95, rep: [40, 1] })} castShadow receiveShadow><tubeGeometry args={[curve, 48, r, 10, false]} /></mesh>;
};
const Glow: React.FC<{ p: V3; s: number; c: string; o?: number; cam: V3 }> = ({ p, s, c, o = 0.6, cam }) => <mesh position={p} rotation={[0, Math.atan2(cam[0] - p[0], cam[2] - p[2]), 0]} material={gm('glow', glowTex(), c, o)}><planeGeometry args={[s, s]} /></mesh>;
const Fish: React.FC<{ p: V3; s?: number; c: string; t: number; d?: number; lamp?: boolean; cam: V3 }> = ({ p, s = 1, c, t, d = 1, lamp, cam }) => <group position={p} scale={[s * d, s, s]}>
  <mesh scale={[0.5, 0.34, 0.2]} material={col(c, 0.4)}><sphereGeometry args={[1, 22, 16]} /></mesh><mesh position={[-0.62, 0, 0]} rotation={[0, 0.3 * Math.sin(t * 9), -Math.PI / 2]} scale={[1, 1, 0.25]} material={col(c, 0.4)}><coneGeometry args={[0.26, 0.36, 4]} /></mesh><mesh position={[0, 0.34, 0]} scale={[1, 1, 0.2]} material={col(c, 0.4)}><coneGeometry args={[0.2, 0.26, 4]} /></mesh>
  <mesh position={[0.28, 0.08, 0.15]} material={col('#FFFFFF', 0.3)}><sphereGeometry args={[0.1, 14, 10]} /></mesh><mesh position={[0.32, 0.08, 0.235]} material={col('#15121A', 0.3)}><sphereGeometry args={[0.045, 10, 8]} /></mesh>
  {lamp && <><Rope pts={[[0.2, 0.32, 0], [0.45, 0.72, 0], [0.72, 0.5, 0]]} r={0.018} /><mesh position={[0.74, 0.44, 0]} material={tm('lure', null, { color: '#FFF0A0', emissive: '#FFE070', emi: 7 })}><sphereGeometry args={[0.07, 12, 8]} /></mesh><Glow p={[0.74, 0.44, 0.05]} s={1.1} c="#FFE890" o={0.7} cam={cam} /></>}
</group>;

export default Fish;
