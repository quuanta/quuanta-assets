// The paper that makes a fortune: a claim deed on a leather pad. A heavy brass stamp comes down and leaves a red mark.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct } from '../../kit/core';
import { RBox, Turned, Sheet } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'land-deed_', W = 0.62, D = 0.84;
/** It lies flat, the top of the page away from you. at: the second when the stamp lands. Leave it out for a stamped page. stamp: the word in the mark. */
const Model: React.FC<{ p?: V3; title?: string; name?: string; stamp?: string; at?: number; label?: string }> = ({ p = [0, 0, 0], title = 'RIGHT TO DIG', name = 'A. Stauch', stamp = 'GRANTED', at = -1, label = 'Owner' }) => {
  const tool = useRef<THREE.Group>(null), mark = useRef<THREE.Mesh>(null), key = K + title + name + label;
  const page = tm(key, ct(key, 1024, 1388, (g, r) => {
    const q = g.createLinearGradient(0, 0, 1024, 1388); q.addColorStop(0, '#F8EBC9'); q.addColorStop(1, '#EBD6A6'); g.fillStyle = q; g.fillRect(0, 0, 1024, 1388); g.strokeStyle = '#7A4E2A'; g.lineWidth = 9; g.strokeRect(46, 46, 932, 1296); g.lineWidth = 3; g.strokeRect(66, 66, 892, 1256);
    g.textAlign = 'center'; g.textBaseline = 'middle'; const put = (t: string, y: number, big: number, f: string, c: string, wide = 820) => { let s = big; do { s -= 4; g.font = f.replace('#', String(s)); } while (g.measureText(t).width > wide); g.fillStyle = c; g.fillText(t, 512, y); };
    put(title, 210, 170, '900 #px "Arial Black", Arial, sans-serif', '#2A1C14'); g.fillStyle = '#A8301E'; g.fillRect(180, 312, 664, 9); put(label, 430, 74, '700 #px Georgia, serif', '#7A5A38'); put(name, 560, 190, 'italic 700 #px "Snell Roundhand", "Brush Script MT", Georgia, serif', '#1E2E5A');
    g.strokeStyle = 'rgba(60,40,24,.5)'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(150, 720 + i * 52); for (let x = 150; x < (i === 5 ? 560 : 874); x += 26) g.quadraticCurveTo(x + 8, 706 + i * 52 + r() * 12, x + 26, 720 + i * 52); g.stroke(); } for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(120,76,30,${r() * 0.06})`; g.beginPath(); g.arc(r() * 1024, r() * 1388, 20 + r() * 120, 0, 7); g.fill(); }
  }), { rough: 0.95, noBump: true }), ink = tm(K + stamp, ct(K + stamp, 512, 512, (g, r) => { g.translate(256, 256); g.rotate(-0.2); g.strokeStyle = '#C4261A'; g.fillStyle = '#C4261A'; g.lineWidth = 20; g.beginPath(); g.arc(0, 0, 228, 0, 7); g.stroke(); g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 196, 0, 7); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 130; do { s -= 3; g.font = `900 ${s}px "Arial Black", Arial, sans-serif`; } while (g.measureText(stamp).width > 360); g.fillText(stamp, 0, 4); g.fillRect(-150, -74, 300, 10); g.fillRect(-150, 66, 300, 10); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 150; i++) g.fillRect(r() * 512 - 256, r() * 512 - 256, 2 + r() * 9, 2 + r() * 5); }), { alpha: 0.4, rough: 0.9, noBump: true });
  const brass = tm(K + 'brass', null, { color: '#D9A441', rough: 0.24, metal: 0.8, env: 2.6 }), leather = tm(K + 'leather', null, { color: '#3E2A20', rough: 0.6 });
  const step = (t: number) => { const s = tool.current, m = mark.current; if (!s || !m) return; if (at < 0) { s.visible = false; m.visible = true; return; } const q = t - at; m.visible = q >= 0; s.visible = true; const up = q < -0.32 ? 1 : q < -0.12 ? 1.14 : q < 0 ? (-q / 0.12) * 1.14 : q < 0.24 ? 0 : Math.min(1, (q - 0.24) / 0.22); s.position.set(0.12 + Math.max(0, q - 0.24) * 0.9, 0.022 + up * 0.44, 0.23 + Math.max(0, q - 0.24) * 0.35); s.rotation.z = -Math.max(0, q - 0.24) * 0.7; };
  return <group position={p} userData={{ step }}>
    <RBox p={[0, 0.008, 0]} a={[W + 0.22, 0.016, D + 0.16]} m={leather} r={0.006} /><Sheet p={[0, 0.0175, 0]} w={W} h={D} m={page} r={[-Math.PI / 2, 0, 0]} /><mesh ref={mark} position={[0.12, 0.019, 0.23]} rotation-x={-Math.PI / 2} material={ink}><planeGeometry args={[0.27, 0.27]} /></mesh>
    <group ref={tool} position={[0.12, 0.46, 0.23]}><Turned line={[[0, 0], [0.13, 0], [0.135, 0.02], [0.12, 0.045], [0.04, 0.06], [0.03, 0.09]]} m={brass} /><Turned p={[0, 0.085, 0]} line={[[0.032, 0], [0.028, 0.05], [0.046, 0.1], [0.052, 0.14], [0.036, 0.175], [0, 0.185]]} m={wood('#7A3E22', 0.35)} /></group>
  </group>;
};
export default Model;
