// A mid-1930s American sedan, no maker's badge: tall rounded cabin, long bonnet, swept separate wings, running board, upright grille, bullet lamps, whitewalls.
// Front is +x.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { RBox } from '../../kit/shapes';
import { Rod } from '../../kit/goods';
const K = 'car-19361_', WX = 1.42;
const ex = (d: (s: THREE.Shape) => void, w: number, b: number) => { const s = new THREE.Shape(); d(s); const g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 6, curveSegments: 24 }); g.translate(0, 0, -w / 2 + b); return g; };
const plateT = () => ct(K + 'plate', 256, 96, (g) => { g.fillStyle = '#1E3A6A'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#F4EEDC'; g.font = '900 52px "InterLocal", Arial'; g.textAlign = 'center'; g.fillText('1·3724', 128, 58); g.font = '900 22px "InterLocal", Arial'; g.fillText('OKLA 1937', 128, 86); });
const Car36: React.FC<{ p?: V3; r?: number; c?: string; spin?: number; lights?: boolean }> = ({ p = [0, 0, 0], r = 0, c = '#2E4A6A', spin = 0, lights = false }) => {
  const body = tm(K + 'b' + c, null, { color: c, rough: 0.28, metal: 0.15, env: 1.8 }), wing = tm(K + 'w' + c, null, { color: new THREE.Color(c).multiplyScalar(0.72).getStyle(), rough: 0.28, metal: 0.15, env: 1.8 }), ch = tm(K + 'ch', null, { color: '#DDE0E6', rough: 0.15, metal: 0.8, env: 2.8 }), gl = tm(K + 'gl', null, { color: '#2C4250', rough: 0.06, metal: 0.4, env: 2 }), rub = tm(K + 'rub', null, { color: '#26242A', rough: 0.9 }), ww = tm(K + 'ww', null, { color: '#F2EDE0', rough: 0.7 }), lamp = tm(K + 'lamp' + lights, null, { color: '#FFF6DC', emissive: '#FFE6A8', emi: lights ? 2.2 : 0.25 });
  const G = useMemo(() => ({
    hull: ex((s) => { s.moveTo(-1.95, 0.42); s.lineTo(1.75, 0.42); s.quadraticCurveTo(1.86, 0.7, 1.78, 0.98); s.quadraticCurveTo(1.3, 1.08, 0.62, 1.1); s.quadraticCurveTo(0.5, 1.6, 0.18, 1.66); s.quadraticCurveTo(-0.6, 1.74, -1.1, 1.6); s.quadraticCurveTo(-1.75, 1.34, -2.02, 0.72); s.quadraticCurveTo(-2.05, 0.5, -1.95, 0.42); }, 1.3, 0.16),
    front: ex((s) => { s.moveTo(-0.62, -0.28); s.quadraticCurveTo(-0.42, 0.42, 0.08, 0.44); s.quadraticCurveTo(0.56, 0.4, 0.6, -0.1); s.lineTo(0.5, -0.1); s.quadraticCurveTo(0.42, 0.24, 0.04, 0.26); s.quadraticCurveTo(-0.32, 0.22, -0.42, -0.28); s.closePath(); }, 0.44, 0.06),
    rear: ex((s) => { s.moveTo(0.5, -0.28); s.quadraticCurveTo(0.42, 0.42, -0.02, 0.44); s.quadraticCurveTo(-0.6, 0.38, -0.74, -0.2); s.lineTo(-0.58, -0.2); s.quadraticCurveTo(-0.4, 0.22, -0.02, 0.26); s.quadraticCurveTo(0.3, 0.2, 0.36, -0.28); s.closePath(); }, 0.42, 0.06),
  }), []);
  const W = ({ x, z }: { x: number; z: number }) => <group position={[x, 0.36, z]}><mesh material={rub} castShadow><torusGeometry args={[0.28, 0.08, 14, 36]} /></mesh>{[1, -1].map((q) => <mesh key={q} position={[0, 0, q * 0.055]} material={ww}><torusGeometry args={[0.235, 0.032, 8, 36]} /></mesh>)}<group rotation={[0, 0, -spin]}><mesh rotation={[Math.PI / 2, 0, 0]} material={wing}><cylinderGeometry args={[0.2, 0.2, 0.1, 30]} /></mesh><mesh rotation={[Math.PI / 2, 0, 0]} material={ch}><cylinderGeometry args={[0.09, 0.09, 0.14, 24]} /></mesh>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[Math.cos(i * 1.257) * 0.145, Math.sin(i * 1.257) * 0.145, 0]} rotation={[Math.PI / 2, 0, 0]} material={rub}><cylinderGeometry args={[0.018, 0.018, 0.108, 10]} /></mesh>)}</group></group>;
  return <group position={p} rotation={[0, r, 0]}>
    <mesh geometry={G.hull} material={body} castShadow receiveShadow />
    {[1, -1].map((q) => <group key={q}>
      <mesh geometry={G.front} position={[WX, 0.56, q * 0.68]} material={wing} castShadow /><mesh geometry={G.rear} position={[-WX, 0.56, q * 0.68]} material={wing} castShadow />
      <RBox p={[0, 0.32, q * 0.72]} a={[1.9, 0.05, 0.28]} m={rub} r={0.02} /><Rod a={[-0.94, 0.33, q * 0.865]} b={[0.94, 0.33, q * 0.865]} r={0.014} m={ch} />
      <W x={WX} z={q * 0.7} /><W x={-WX} z={q * 0.7} />
      {([[0.14, 0.52], [-0.52, 0.56], [-1.12, 0.36]] as const).map(([x, w], i) => <RBox key={i} p={[x, 1.33, q * 0.645]} a={[w, 0.32, 0.03]} m={gl} r={0.014} rot={[q * 0.04, 0, 0]} />)}
      <Rod a={[1.72, 0.96, q * 0.652]} b={[-1.5, 1.08, q * 0.652]} r={0.011} m={ch} />{[-0.18, -0.86].map((x) => <RBox key={x} p={[x, 1.02, q * 0.67]} a={[0.13, 0.03, 0.03]} m={ch} r={0.012} />)}{[0.46, -0.2, -0.86].map((x) => <RBox key={x} p={[x + 0.02, 0.8, q * 0.651]} a={[0.012, 0.66, 0.008]} m={rub} r={0.003} />)}
      <group position={[1.66, 1.12, q * 0.56]}><mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 1.5, 1]} material={body} castShadow><sphereGeometry args={[0.125, 20, 16]} /></mesh><mesh position={[0.1, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={ch}><cylinderGeometry args={[0.128, 0.122, 0.05, 24]} /></mesh><mesh position={[0.12, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={lamp}><cylinderGeometry args={[0.108, 0.108, 0.03, 24]} /></mesh></group>
      <mesh position={[-2.08, 0.72, q * 0.62]} material={tm(K + 'tail', null, { color: '#D8282A', emissive: '#A01010', emi: 0.6 })}><sphereGeometry args={[0.05, 14, 10]} /></mesh></group>)}
    <RBox p={[0.44, 1.35, 0]} a={[0.03, 0.34, 1.06]} m={gl} r={0.013} rot={[0, 0, 0.32]} /><RBox p={[0.45, 1.36, 0]} a={[0.045, 0.36, 0.03]} m={body} r={0.01} rot={[0, 0, 0.32]} /><RBox p={[-1.62, 1.33, 0]} a={[0.03, 0.24, 0.66]} m={gl} r={0.013} rot={[0, 0, -0.62]} />
    <group position={[1.97, 0.8, 0]}><mesh scale={[0.42, 1.25, 0.9]} material={ch} castShadow><sphereGeometry args={[0.3, 24, 18]} /></mesh>{Array.from({ length: 11 }, (_, i) => <RBox key={i} p={[0.105, 0.02, (i - 5) * 0.04]} a={[0.06, 0.56 - Math.abs(i - 5) * 0.055, 0.017]} m={rub} r={0.006} />)}</group><RBox p={[1.66, 1.17, 0]} a={[0.4, 0.05, 0.03]} m={ch} r={0.014} />
    {[2.3, -2.3].map((x) => <group key={x}><RBox p={[x, 0.46, 0]} a={[0.05, 0.1, 1.6]} m={ch} r={0.024} />{[-0.35, 0.35].map((z) => <RBox key={z} p={[x - Math.sign(x) * 0.14, 0.46, z]} a={[0.3, 0.04, 0.05]} m={rub} r={0.01} />)}</group>)}
    {[2.335, -2.335].map((x) => <mesh key={x} position={[x, 0.6, 0]} rotation={[0, (Math.sign(x) * Math.PI) / 2, 0]} material={tm(K + 'plate', plateT(), { rough: 0.5, noBump: true })}><planeGeometry args={[0.34, 0.13]} /></mesh>)}
  </group>;
};
export default Car36;
