// A big official notice on a stand. Its lines appear one by one, and a red pen draws a ring round the one that matters.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex, rnd } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
const F = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`;
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, big: number, w: number, c: string) => { let s = big; g.font = F(s); while (g.measureText(t).width > w && s > 10) { s -= 4; g.font = F(s); } g.fillStyle = c; g.fillText(t, x, y); };

const K = 'official-notice_';
/** lines appear at their second in `on`. ring: which line gets the red ring, ringAt: when it is drawn. */
const Model: React.FC<{ p?: V3; title?: string; lines?: string[]; on?: number[]; ring?: number; ringAt?: number; color?: string }> = ({ p = [0, 0, 0], title = 'NEW RULE', lines = ['UNUSED DATA', 'MUST ROLL OVER'], on = [], ring = -1, ringAt = 0, color = '#1E6E5A' }) => {
  const rows = useRef<THREE.Group>(null), pen = useRef<THREE.Mesh>(null), key = K + title + color, dark = tm(K + 'frame', null, { color: '#4A3626', rough: 0.6 }), n = lines.length, gap = 0.92 / n, Y = (i: number) => 1.72 - gap * (i + 0.5);
  const paper = tm(key, ct(key, 1024, 1100, (g, r) => { g.fillStyle = '#FBF7EA'; g.fillRect(0, 0, 1024, 1100); g.fillStyle = color; g.fillRect(0, 0, 1024, 215); g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, title, 512, 112, 140, 930, '#FFFFFF'); for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(120,100,60,${r() * 0.09})`; g.lineWidth = 2; g.beginPath(); g.moveTo(r() * 1024, r() * 1100); g.lineTo(r() * 1024, r() * 1100); g.stroke(); } }), { rough: 0.9, bump: 0.3 });
  const line = (t: string) => tm(K + 'l' + t, ct(K + 'l' + t, 1024, 230, (g) => { g.clearRect(0, 0, 1024, 230); g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, t, 512, 120, 170, 930, '#1E1A1E'); }), { alpha: 0.4, noBump: true, rough: 0.9 });
  const arc = useMemo(() => { const at = Array.from({ length: 41 }, (_, i) => { const a = 2.2 - (i / 40) * 6.6; return new THREE.Vector3(Math.cos(a) * (0.52 + i * 0.0006), Math.sin(a) * (0.125 + i * 0.0006), 0); }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(at), 160, 0.011, 8); }, []);
  const step = (t: number) => { rows.current?.children.forEach((c, i) => { const q = t - (on[i] ?? 0); c.visible = q >= 0; c.scale.setScalar(1 + Math.max(0, 0.12 - q) * 2); }); if (pen.current) { const u = Math.min(1, Math.max(0, (t - ringAt) / 0.5)); pen.current.visible = ring >= 0 && u > 0; arc.setDrawRange(0, Math.floor((u * (arc.index?.count ?? 0)) / 6) * 6); } };
  return <group position={p} userData={{ step }}>{[-0.5, 0.5].map((x) => <group key={x}><RBox p={[x, 1.02, -0.05]} a={[0.07, 2.04, 0.06]} m={dark} r={0.014} /><RBox p={[x, 0.03, -0.05]} a={[0.11, 0.06, 0.5]} m={dark} r={0.02} /></group>)}<RBox p={[0, 1.37, 0]} a={[1.3, 1.36, 0.05]} m={dark} r={0.02} /><RBox p={[0, 1.37, 0.028]} a={[1.18, 1.24, 0.008]} m={tm(K + 'edge', null, { color: '#EDE6D2', rough: 0.9 })} r={0.003} /><mesh position={[0, 1.37, 0.0335]} material={paper} receiveShadow><planeGeometry args={[1.17, 1.23]} /></mesh>
    <group ref={rows}>{lines.map((l, i) => <mesh key={i} position={[0, Y(i), 0.037]} material={line(l)}><planeGeometry args={[1.1, 0.247]} /></mesh>)}</group>{ring >= 0 && <mesh ref={pen} visible={false} geometry={arc} position={[0, Y(ring), 0.05]} rotation={[0, 0, 0.03]} material={tm(K + 'pen', null, { color: '#D8301E', rough: 0.4 })} />}
    {[[-0.54, 1.94], [0.54, 1.94], [-0.54, 0.8], [0.54, 0.8]].map(([x, y], i) => <mesh key={i} position={[x, y, 0.045]} material={tm(K + 'pin', null, { color: '#E8B02A', rough: 0.3 })}><sphereGeometry args={[0.02, 16, 12]} /></mesh>)}</group>;
};
export default Model;
