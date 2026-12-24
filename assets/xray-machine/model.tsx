// An X-ray machine of about 1910: a wooden cabinet with two brass coils, a glowing glass tube on an arm, and a screen on a stand. Whoever stands behind the screen shows their ribs.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'xray-machine_';
/** on: the second when it is switched on, 0 is always on. y: how high the middle of the screen is. */
const Model: React.FC<{ p?: V3; on?: number; y?: number; color?: string }> = ({ p = [0, 0, 0], on = 0, y = 0.78, color = '#7E4A2A' }) => {
  const lit = useRef<THREE.Group>(null), dark = useRef<THREE.Mesh>(null), oak = wood(color, 0.45), brass = tm(K + 'brass', null, { color: '#D9A441', rough: 0.24, metal: 0.8, env: 2.6 }), iron = tm(K + 'iron', null, { color: '#2A2A2E', rough: 0.45, metal: 0.6, env: 1.6 }), wire = tm(K + 'wire', null, { color: '#1E1A1A', rough: 0.7 }), coil = tm(K + 'coil', ct(K + 'coil', 64, 512, (g) => { g.fillStyle = '#8A3A1E'; g.fillRect(0, 0, 64, 512); for (let i = 0; i < 512; i += 12) { g.fillStyle = '#D07A44'; g.fillRect(0, i, 64, 6); } }), { rough: 0.35, metal: 0.4, env: 1.6 });
  const bones = tm(K + 'bones', ct(K + 'bones', 768, 768, (g, r) => {
    const q = g.createRadialGradient(384, 384, 60, 384, 384, 520); q.addColorStop(0, '#1E6A4A'); q.addColorStop(1, '#04180F'); g.fillStyle = q; g.fillRect(0, 0, 768, 768); g.shadowColor = '#9CFFD0'; g.shadowBlur = 22; g.strokeStyle = '#D8FFEA'; g.fillStyle = '#D8FFEA'; g.lineCap = 'round';
    for (let i = 0; i < 13; i++) { g.beginPath(); g.roundRect(384 - 21, 40 + i * 54, 42, 40, 13); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(350, 62 + i * 54); g.lineTo(418, 62 + i * 54); g.stroke(); }
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const w = [150, 196, 224, 238, 238, 222, 190][i], a = 130 + i * 62; g.lineWidth = 19 - i * 0.8; g.beginPath(); g.moveTo(384 + s * 24, a - 14); g.bezierCurveTo(384 + s * w * 0.8, a - 52, 384 + s * w * 1.25, a + 34, 384 + s * w * 0.62, a + 74); g.stroke(); }
    g.lineWidth = 22; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(384 + s * 26, 96); g.quadraticCurveTo(384 + s * 150, 44, 384 + s * 300, 86); g.stroke(); } g.shadowBlur = 40; g.fillStyle = 'rgba(190,255,220,.32)'; g.beginPath(); g.ellipse(338, 372, 76, 98, 0.4, 0, 7); g.fill(); g.shadowBlur = 0; for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(200,255,226,${r() * 0.12})`; g.fillRect(r() * 768, r() * 768, 2, 2); }
  }), { rough: 0.3, noBump: true, emissive: '#C8FFE2', emi: 1.15, emiMap: true }), off = tm(K + 'off', null, { color: '#20382E', rough: 0.15, metal: 0.2, env: 2 }), glass = tm(K + 'glass', null, { color: '#C8FFE0', rough: 0.05, env: 3, transparent: true, opacity: 0.5, emissive: '#6CFFB4', emi: 0.9 });
  const step = (t: number) => { const u = t - on, shows = u > 0 && !(u < 0.36 && Math.floor(u * 22) % 2); if (lit.current) lit.current.visible = shows; if (dark.current) dark.current.visible = !shows; };
  return <group position={p} userData={{ step }}>
    <group position={[1.05, 0, -0.45]}><RBox p={[0, 0.5, 0]} a={[0.82, 0.94, 0.56]} m={oak} r={0.02} />{[0.27, 0.69].map((v) => <RBox key={v} p={[0, v, 0.285]} a={[0.68, 0.33, 0.02]} m={wood('#5E341C', 0.45)} r={0.012} />)}<RBox p={[0, 0.99, 0]} a={[0.92, 0.05, 0.64]} m={wood('#5E341C', 0.35)} r={0.015} />{[-0.35, 0.35].flatMap((x) => [-0.22, 0.22].map((z) => <Post key={x + '_' + z} p={[x, 0, z]} h={0.05} top={0.035} m={iron} />))}
      {[-0.22, 0.22].map((x) => <group key={x} position={[x, 1.01, -0.05]}><mesh position={[0, 0.24, 0]} material={coil} castShadow><cylinderGeometry args={[0.1, 0.1, 0.44, 32]} /></mesh>{[0.02, 0.47].map((v) => <mesh key={v} position={[0, v, 0]} material={wood('#3A2014', 0.4)} castShadow><cylinderGeometry args={[0.13, 0.13, 0.035, 32]} /></mesh>)}<mesh position={[0, 0.55, 0]} material={brass} castShadow><sphereGeometry args={[0.06, 24, 16]} /></mesh></group>)}
      {[-0.2, 0, 0.2].map((x, i) => <group key={x} position={[x, 0.5, 0.3]}><mesh rotation-x={Math.PI / 2} material={brass}><cylinderGeometry args={[0.05, 0.05, 0.03, 24]} /></mesh><RBox p={[0, 0, 0.03]} a={[0.015, 0.08, 0.02]} m={iron} r={0.004} rot={[0, 0, i - 1]} /></group>)}</group>
    <Post p={[0.45, 0, -1.02]} h={1.6} top={0.03} m={iron} /><Post p={[0.45, 0, -1.02]} h={0.05} top={0.2} foot={0.24} m={iron} /><Bend at={[[0.45, 1.35, -1.02], [0.25, 1.4, -1.0], [0.02, y + 0.22, -0.95]]} r={0.02} m={brass} /><mesh position={[0, y + 0.05, -0.95]} material={glass}><sphereGeometry args={[0.14, 28, 20]} /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.2, y + 0.05, -0.95]} rotation-z={Math.PI / 2} material={glass}><cylinderGeometry args={[0.035, 0.05, 0.18, 18]} /></mesh>)}
    <Bend at={[[0.83, 1.55, -0.5], [0.66, 1.3, -0.8], [0.29, y + 0.05, -0.95]]} r={0.01} m={wire} /><Bend at={[[1.27, 1.55, -0.5], [0.8, 1.75, -1.25], [-0.1, 1.4, -1.25], [-0.29, y + 0.05, -0.95]]} r={0.01} m={wire} />
    {[-0.43, 0.43].map((x) => <group key={x}><Post p={[x, 0, 0]} h={y + 0.42} top={0.022} m={brass} /><RBox p={[x, 0.03, 0]} a={[0.07, 0.06, 0.46]} m={iron} r={0.02} /><mesh position={[x, y + 0.45, 0]} material={brass}><sphereGeometry args={[0.035, 18, 12]} /></mesh></group>)}
    <RBox p={[0, y, 0]} a={[0.8, 0.72, 0.05]} m={oak} r={0.016} /><mesh ref={dark} position={[0, y, 0.0265]} material={off} visible={on > 0}><planeGeometry args={[0.68, 0.6]} /></mesh>
    <group ref={lit} visible={on <= 0}><mesh position={[0, y, 0.027]} material={bones}><planeGeometry args={[0.68, 0.6]} /></mesh><mesh position={[0, y, 0.05]} material={gm(K + 'g', glowTex(), '#4CFFA8', 0.3)}><planeGeometry args={[1.5, 1.4]} /></mesh><mesh position={[0, y + 0.05, -0.8]} material={gm(K + 'g2', glowTex(), '#7CFFC0', 0.7)}><planeGeometry args={[0.9, 0.9]} /></mesh></group>
    <Turned p={[1.36, 1.015, -0.3]} line={[[0, 0], [0.05, 0], [0.045, 0.02], [0.012, 0.03], [0.012, 0.07], [0.03, 0.09], [0, 0.11]]} m={brass} />
  </group>;
};
export default Model;
