// A row of prison bars with a gate in it: round bars, flat cross straps with rivets, a heavy lock.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct } from '../../kit/core';
import { RBox, Post } from '../../kit/shapes';

const K = 'cell-bars_';
/** w, h: size in metres. shut: the second the gate slams; leave it out for a gate that is already closed. */
const Model: React.FC<{ p?: V3; w?: number; h?: number; shut?: number }> = ({ p = [0, 0, 0], w = 3, h = 2.5, shut = -1 }) => {
  const gate = useRef<THREE.Group>(null), G = 0.92, steel = tm(K + 'steel', ct(K + 'steel', 256, 512, (g, r) => { g.fillStyle = '#59636B'; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 320; i++) { g.fillStyle = r() < 0.55 ? `rgba(150,84,44,${r() * 0.4})` : `rgba(226,232,236,${r() * 0.22})`; g.beginPath(); g.ellipse(r() * 256, r() * 512, 2 + r() * 9, 2 + r() * 14, 0, 0, 7); g.fill(); } }), { rough: 0.5, metal: 0.5, env: 1.5 }), dark = tm(K + 'dark', null, { color: '#2C3238', rough: 0.5, metal: 0.5 }), brass = tm(K + 'brass', null, { color: '#C89A3A', rough: 0.35, metal: 0.7, env: 1.8 });
  const step = (t: number) => { if (!gate.current) return; const u = shut < 0 ? 1 : Math.min(1, Math.max(0, (t - shut) / 0.28)), q = t - shut - 0.28; gate.current.position.x = (1 - u * u) * 0.86 + (shut >= 0 && q > 0 && q < 0.4 ? Math.sin(q * 50) * 0.008 * (1 - q / 0.4) : 0); };
  const Bars: React.FC<{ a: number; b: number; z?: number }> = ({ a, b, z = 0 }) => { const n = Math.max(1, Math.round((b - a) / 0.135)), xs = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); return <group position={[0, 0, z]}>{xs.map((x) => <Post key={x} p={[x, 0.05, 0]} h={h - 0.1} top={0.014} foot={0.014} m={steel} sides={12} />)}{[0.09, h * 0.42, h * 0.7, h - 0.09].map((y) => <group key={y}><RBox p={[(a + b) / 2, y, 0]} a={[b - a + 0.05, 0.05, 0.036]} m={steel} r={0.008} />{xs.map((x) => <mesh key={x} position={[x, y, 0.02]} material={dark}><sphereGeometry args={[0.009, 10, 8]} /></mesh>)}</group>)}</group>; };
  const l = -w / 2, r = w / 2, g0 = -G / 2, g1 = G / 2;
  return <group position={p} userData={{ step }}>
    <Bars a={l} b={g0 - 0.06} /><Bars a={g1 + 0.06} b={r} /><RBox p={[0, h + 0.03, 0]} a={[w + 0.1, 0.09, 0.09]} m={dark} r={0.015} /><RBox p={[0, 0.025, 0]} a={[w + 0.1, 0.05, 0.09]} m={dark} r={0.012} />{[g0 - 0.06, g1 + 0.06].map((x) => <RBox key={x} p={[x, h / 2, 0]} a={[0.06, h, 0.07]} m={dark} r={0.012} />)}
    <group ref={gate}><Bars a={g0} b={g1} z={0.06} /><RBox p={[g0 + 0.05, h * 0.42, 0.095]} a={[0.15, 0.24, 0.05]} m={dark} r={0.015} /><mesh position={[g0 + 0.05, h * 0.42 + 0.03, 0.122]} rotation-x={Math.PI / 2} material={brass}><cylinderGeometry args={[0.026, 0.026, 0.008, 24]} /></mesh><RBox p={[g0 + 0.05, h * 0.42 + 0.018, 0.128]} a={[0.008, 0.03, 0.004]} m={dark} r={0.002} /></group>
  </group>;
};
export default Model;
