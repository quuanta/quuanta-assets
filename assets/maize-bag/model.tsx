// A 10 kg paper bag of maize meal. It sinks as the family eats, and it never runs away.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex, rnd } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
const F = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`;
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, big: number, w: number, c: string) => { let s = big; g.font = F(s); while (g.measureText(t).width > w && s > 10) { s -= 4; g.font = F(s); } g.fillStyle = c; g.fillText(t, x, y); };

const K = 'maize-bag_';
/** from, to: how full, 0 to 1. at, secs: when it goes down and how long that takes. */
const Model: React.FC<{ p?: V3; from?: number; to?: number; at?: number; secs?: number; title?: string }> = ({ p = [0, 0, 0], from = 1, to = 1, at = 0, secs = 2, title = 'MAIZE MEAL' }) => {
  const bag = useRef<THREE.Group>(null);
  const geo = useMemo(() => { const g = new THREE.BoxGeometry(0.34, 0.5, 0.17, 26, 34, 14), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) / 0.17, y = a.getY(i) / 0.5 + 0.5, z = a.getZ(i) / 0.085, belly = Math.sin(Math.min(1, y * 1.12) * Math.PI) ** 0.6, top = Math.max(0, (y - 0.8) / 0.2); const nz = z * (0.72 + 0.42 * belly * (1 - x * x * 0.45)) * (1 - top * 0.86), nx = x * (0.94 + 0.09 * belly - 0.04 * top) + 0.018 * Math.sin(y * 13 + z), ny = y * 0.5 + 0.006 * Math.sin(x * 9 + z * 4) * y; a.setXYZ(i, nx * 0.17, ny, nz * 0.085 + 0.004 * Math.sin(x * 11 + y * 17) * (1 - top)); } g.computeVertexNormals(); return g; }, []);
  const plain = tm(K + 'paper', ct(K + 'paper', 512, 512, (g, r) => { g.fillStyle = '#F3E7C8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(140,110,60,${r() * 0.2})`; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(r() * 512, r() * 512); g.lineTo(r() * 512, r() * 512); g.stroke(); } }), { rough: 0.95 });
  const front = tm(K + 'f' + title, ct(K + 'f' + title, 1024, 1506, (g, r) => {
    g.fillStyle = '#F3E7C8'; g.fillRect(0, 0, 1024, 1506); g.fillStyle = '#D8362A'; g.fillRect(0, 230, 1024, 470); g.fillStyle = '#F2B92E'; g.fillRect(0, 700, 1024, 44); g.fillRect(0, 186, 1024, 44); g.textAlign = 'center'; g.textBaseline = 'middle'; const [a, ...b] = title.split(' '); fit(g, a, 512, 360, 250, 860, '#FFFFFF'); fit(g, b.join(' '), 512, 580, 230, 860, '#FFFFFF');
    g.save(); g.translate(512, 1060); g.rotate(0.5); g.fillStyle = '#4E9A3A'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 270); g.quadraticCurveTo(s * 230, 90, s * 130, -150); g.quadraticCurveTo(s * 70, 60, 0, 270); g.fill(); } g.fillStyle = '#F2B92E'; g.beginPath(); g.ellipse(0, -20, 92, 250, 0, 0, 7); g.fill(); g.fillStyle = '#FFD85A'; for (let y = -220; y < 200; y += 38) for (let x = -60; x <= 60; x += 40) { if ((x / 92) ** 2 + ((y + 20) / 250) ** 2 < 0.8) { g.beginPath(); g.roundRect(x - 15, y - 14, 30, 28, 9); g.fill(); } } g.restore();
    fit(g, '10 KG', 830, 1395, 120, 320, '#2A1C14'); for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(90,50,20,${r() * 0.16})`; g.lineWidth = 2 + r() * 4; g.beginPath(); const x = r() * 1024, y = r() * 1506; g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 200, y + (r() - 0.5) * 200); g.stroke(); }
  }), { rough: 0.9, bump: 0.6 });
  const step = (t: number) => { const u = Math.min(1, Math.max(0, (t - at) / secs)), n = 4, e = to === from ? 0 : (Math.floor(u * n) + Math.min(1, ((u * n) % 1) * 3)) / n, v = from + (to - from) * Math.min(1, e); if (bag.current) bag.current.scale.set(1 + (1 - v) * 0.1, 0.24 + v * 0.76, 1 + (1 - v) * 0.12); };
  return <group position={p} userData={{ step }}><group ref={bag} scale={[1 + (1 - from) * 0.1, 0.24 + from * 0.76, 1]}><mesh geometry={geo} material={[plain, plain, plain, plain, front, plain]} castShadow receiveShadow /><RBox p={[0, 0.505, 0]} a={[0.31, 0.03, 0.022]} m={plain} r={0.008} />{Array.from({ length: 15 }, (_, i) => <RBox key={i} p={[-0.14 + i * 0.02, 0.505, 0.0115]} a={[0.011, 0.003, 0.002]} m={tm(K + 'thread', null, { color: '#C8362A', rough: 0.9 })} r={0.0006} />)}</group></group>;
};
export default Model;
