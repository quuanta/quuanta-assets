// Long blocks of factory ice stacked on wooden slats, with cold air falling off them and a pair of iron tongs.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd } from '../../kit/core';
import { RBox, Bend } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'ice-blocks_';
const Model: React.FC<{ p?: V3; across?: number; high?: number; tongs?: boolean; mist?: boolean }> = ({ p = [0, 0, 0], across = 3, high = 3, tongs = true, mist = true }) => {
  const cold = useRef<THREE.Group>(null), w = 0.42, h = 0.3, d = 1.05, slat = wood('#8A6442', 0.9), iron = tm(K + 'iron', null, { color: '#3A3C40', rough: 0.45, metal: 0.7, env: 1.6 });
  const ice = tm(K + 'ice', ct(K + 'ice', 512, 512, (g, r) => { const q = g.createLinearGradient(0, 0, 512, 512); q.addColorStop(0, '#E4F6FC'); q.addColorStop(0.5, '#A8DAEE'); q.addColorStop(1, '#D4F0FA'); g.fillStyle = q; g.fillRect(0, 0, 512, 512); const c = g.createRadialGradient(256, 256, 20, 256, 256, 210); c.addColorStop(0, 'rgba(255,255,255,.95)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 15; i++) { g.lineWidth = 1 + r() * 4; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 170; y += (r() - 0.5) * 170; g.lineTo(x, y); } g.stroke(); } for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.5})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 4, 0, 7); g.fill(); } }), { rough: 0.08, env: 2.4, bump: 0.6, emissive: '#6CB8DC', emi: 0.14 }), puff = tm(K + 'mist', ct(K + 'mist', 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,.85)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }), { transparent: true, opacity: 0.34, noBump: true, emissive: '#FFFFFF', emi: 0.25, rough: 1 });
  const step = (t: number) => cold.current?.children.forEach((o, i) => { const u = (t * (0.13 + rnd(i) * 0.09) + rnd(i + 30)) % 1; o.position.set((rnd(i + 2) - 0.5) * across * w * 1.5 + Math.sin(t + i) * 0.05, Math.max(0.1, (high * h + 0.1) * (1 - u)), d / 2 + 0.04 + u * 0.55); o.scale.setScalar(0.35 + u * 0.75); });
  return <group position={p} userData={{ step }}>
    {[-0.38, 0, 0.38].map((z) => <RBox key={z} p={[0, 0.045, z]} a={[across * w + 0.24, 0.09, 0.11]} m={slat} r={0.012} />)}
    {Array.from({ length: high }, (_, y) => Array.from({ length: Math.max(1, across - (y > 1 ? y - 1 : 0)) }, (_, x, n = Math.max(1, across - (y > 1 ? y - 1 : 0))) => <RBox key={y + '_' + x} p={[(x - (n - 1) / 2) * (w + 0.02) + (rnd(y * 9 + x) - 0.5) * 0.02, 0.09 + h / 2 + y * (h + 0.006), (rnd(y * 5 + x + 2) - 0.5) * 0.09]} a={[w, h, d]} m={ice} r={0.028} rot={[0, (rnd(y * 7 + x) - 0.5) * 0.05, 0]} />))}
    {tongs && <group position={[(across * w) / 2 + 0.3, 0.62, 0.2]} rotation={[0, 0.5, 0.12]}>{[-1, 1].map((s) => <Bend key={s} at={[[s * 0.05, 0.12, 0], [-s * 0.03, -0.12, 0], [-s * 0.19, -0.34, 0], [-s * 0.07, -0.58, 0]]} r={0.014} m={iron} />)}{[-1, 1].map((s) => <mesh key={s} position={[s * 0.07, 0.18, 0]} material={iron} castShadow><torusGeometry args={[0.06, 0.013, 10, 24]} /></mesh>)}</group>}
    {mist && <group ref={cold}>{Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[0, 0.3, d / 2 + 0.2]} material={puff}><planeGeometry args={[0.7, 0.5]} /></mesh>)}</group>}
  </group>;
};
export default Model;
