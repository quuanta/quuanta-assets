// A twin-bell alarm clock. The hands run to the hour you give, then it rings.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex, rnd } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
const F = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`;
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, big: number, w: number, c: string) => { let s = big; g.font = F(s); while (g.measureText(t).width > w && s > 10) { s -= 4; g.font = F(s); } g.fillStyle = c; g.fillText(t, x, y); };

const K = 'alarm-clock_';
/** from, to: the time in hours. at, secs: when the hands start to run and for how long. ring: shake when they arrive. */
const Model: React.FC<{ p?: V3; from?: number; to?: number; at?: number; secs?: number; day?: string; ring?: boolean; color?: string }> = ({ p = [0, 0, 0], from = 11, to = 12, at = 0, secs = 1, day = 'SUNDAY', ring = true, color = '#D2402C' }) => {
  const all = useRef<THREE.Group>(null), hour = useRef<THREE.Group>(null), min = useRef<THREE.Group>(null), hit = useRef<THREE.Group>(null), body = tm(K + 'b' + color, null, { color, rough: 0.3, metal: 0.25, env: 1.8 }), brass = tm(K + 'brass', null, { color: '#E0AE4A', rough: 0.25, metal: 0.8, env: 2.4 }), ink = tm(K + 'ink', null, { color: '#1A161C', rough: 0.5 });
  const dial = tm(K + 'd' + day, ct(K + 'd' + day, 1024, 1024, (g) => { g.fillStyle = '#FBF6E8'; g.fillRect(0, 0, 1024, 1024); g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; g.font = F(i === 12 ? 150 : 104); g.fillStyle = i === 12 ? '#D8301E' : '#1A161C'; g.fillText(String(i), 512 + Math.sin(a) * 372, 520 - Math.cos(a) * 372); } for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r = i % 5 ? 474 : 456; g.strokeStyle = '#1A161C'; g.lineWidth = i % 5 ? 5 : 12; g.beginPath(); g.moveTo(512 + Math.sin(a) * r, 512 - Math.cos(a) * r); g.lineTo(512 + Math.sin(a) * 492, 512 - Math.cos(a) * 492); g.stroke(); } g.fillStyle = '#1A161C'; g.beginPath(); g.roundRect(312, 640, 400, 116, 26); g.fill(); fit(g, day, 512, 702, 84, 360, '#FFD23E'); }), { rough: 0.55, noBump: true });
  const step = (t: number) => { const u = Math.min(1, Math.max(0, (t - at) / secs)), e = u * u * (3 - 2 * u), h = from + (to - from) * e; if (hour.current) hour.current.rotation.z = -(h / 12) * Math.PI * 2; if (min.current) min.current.rotation.z = -h * Math.PI * 2; const go = ring && t > at + secs && t < at + secs + 1.6; if (all.current) { all.current.rotation.z = go ? Math.sin(t * 70) * 0.035 : 0; all.current.position.x = go ? Math.sin(t * 53) * 0.003 : 0; } if (hit.current) hit.current.rotation.z = go ? Math.sin(t * 60) * 0.35 : 0; };
  return <group position={p} userData={{ step }}><group ref={all}>
    {[-1, 1].map((s) => <group key={s} position={[s * 0.052, 0, 0]} rotation={[0, 0, s * 0.42]}><Post p={[0, 0.004, 0]} h={0.05} top={0.0075} foot={0.0055} m={brass} /></group>)}
    <group position={[0, 0.118, 0]}><mesh rotation-x={Math.PI / 2} material={body} castShadow><cylinderGeometry args={[0.09, 0.086, 0.056, 56]} /></mesh><mesh position={[0, 0, 0.0285]} material={brass} castShadow><torusGeometry args={[0.0855, 0.006, 14, 64]} /></mesh><mesh position={[0, 0, 0.0288]} material={dial}><circleGeometry args={[0.083, 56]} /></mesh>
      <group ref={hour} position={[0, 0, 0.031]}><RBox p={[0, 0.019, 0]} a={[0.0085, 0.046, 0.002]} m={ink} r={0.001} /></group><group ref={min} position={[0, 0, 0.0335]}><RBox p={[0, 0.029, 0]} a={[0.0055, 0.068, 0.002]} m={ink} r={0.001} /></group><mesh position={[0, 0, 0.0355]} material={brass}><sphereGeometry args={[0.0055, 16, 12]} /></mesh></group>
    {[-1, 1].map((s) => <group key={s} position={[s * 0.052, 0.198, 0]} rotation={[0, 0, -s * 0.45]}><Turned p={[0, 0.012, 0]} line={[[0.036, 0], [0.036, 0.004], [0.031, 0.02], [0.017, 0.031], [0, 0.034]]} m={brass} /><Post p={[0, -0.012, 0]} h={0.03} top={0.0035} m={brass} /></group>)}
    <group ref={hit} position={[0, 0.2, 0]}><Post p={[0, 0, 0]} h={0.036} top={0.0025} m={brass} /><mesh position={[0, 0.04, 0]} rotation-z={Math.PI / 2} material={body}><capsuleGeometry args={[0.0065, 0.014, 6, 14]} /></mesh></group><Bend at={[[-0.03, 0.235, 0], [0, 0.262, 0], [0.03, 0.235, 0]]} r={0.0035} m={brass} />
  </group></group>;
};
export default Model;
