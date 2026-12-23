// Bed v2: posts and legs to the floor, a soft mattress, a stitched patchwork quilt that drapes over the sides, dented pillows.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { RBox } from '../../kit/shapes';

const woodT = () => ct('bed2_wood', 512, 512, (g, r) => {
  g.fillStyle = '#A06A3C'; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 150; k++) { g.strokeStyle = r() < 0.6 ? `rgba(70,38,16,${0.12 + r() * 0.22})` : `rgba(240,190,130,${0.1 + r() * 0.16})`; g.lineWidth = 1 + r() * 3; const y = r() * 512, a = 3 + r() * 9, f = 0.008 + r() * 0.012; g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x * f + k) * a); g.stroke(); }
  for (let k = 0; k < 4; k++) { const x = r() * 512, y = r() * 512; for (let i = 5; i > 0; i--) { g.strokeStyle = 'rgba(60,30,12,0.45)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, i * 7, i * 3.4, 0, 0, 7); g.stroke(); } }
});
const quiltT = () => ct('bed2_quilt', 1024, 1024, (g, r) => {
  const C = ['#E2602F', '#F2C24A', '#2E7AC8', '#F6ECD6', '#2E9A7A'], N = 6, s = 1024 / N;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const X = x * s, Y = y * s, k = (x * 2 + y * 3) % 5; g.fillStyle = C[k]; g.fillRect(X, Y, s, s);
    const c2 = C[(k + 3) % 5]; g.fillStyle = c2;
    if ((x + y) % 3 === 0) { g.beginPath(); g.moveTo(X + s / 2, Y + 24); g.lineTo(X + s - 24, Y + s / 2); g.lineTo(X + s / 2, Y + s - 24); g.lineTo(X + 24, Y + s / 2); g.fill(); }
    else if ((x + y) % 3 === 1) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(X + 28 + i * 38, Y + 28 + j * 38, 8, 0, 7); g.fill(); }
    const gr = g.createRadialGradient(X + s / 2, Y + s / 2, s * 0.2, X + s / 2, Y + s / 2, s * 0.74); gr.addColorStop(0, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(40,20,50,0.4)'); g.fillStyle = gr; g.fillRect(X, Y, s, s);
    g.strokeStyle = 'rgba(255,250,235,0.85)'; g.lineWidth = 4; g.setLineDash([13, 9]); g.strokeRect(X + 11, Y + 11, s - 22, s - 22); g.setLineDash([]);
  }
  for (const tint of ['rgba(0,0,0,0.07)', 'rgba(255,255,255,0.08)']) { g.fillStyle = tint; for (let n = 4500; n > 0; n--) { const u = r() * 1024, v = r() * 1024; g.fillRect(u, v, 2, 5); } }
});
// the quilt as cloth: it follows the mattress across, rounds its edge and hangs in folds
const quiltGeo = () => {
  const NX = 90, NZ = 50, g = new THREE.PlaneGeometry(1, 1, NX, NZ), p = g.attributes.position, half = 0.5, R = 0.075, drop = 0.27, arc = (Math.PI / 2) * R, tot = half - R + arc + drop;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, v = p.getY(i) + 0.5, s = Math.abs(u) * tot, sg = Math.sign(u), z = 0.98 - v * 1.36, puff = 0.013 * Math.abs(Math.sin((u * 3 + 3) * Math.PI)) ** 0.5 * Math.abs(Math.sin(v * 6 * Math.PI)) ** 0.5;
    let x: number, y: number;
    if (s < half - R) { x = s; y = 0.665 + puff + 0.012 * Math.cos(x * 3); } else if (s < half - R + arc) { const a = (s - half + R) / R; x = half - R + Math.sin(a) * (R + puff); y = 0.59 + Math.cos(a) * (R + puff); }
    else { const d = (s - half + R - arc) / drop; x = half + puff + d * (0.022 + 0.026 * Math.sin(z * 17 + sg)); y = 0.59 - d * drop * (1 + 0.05 * Math.sin(z * 9 + 2 * sg)); }
    const foot = Math.max(0, (0.16 - v) / 0.16); p.setXYZ(i, sg * x, y - foot * foot * 0.05, z);
  }
  g.computeVertexNormals(); return g;
};
const pillowGeo = () => {
  const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position, sq = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e;
  for (let i = 0; i < p.count; i++) { const x = sq(p.getX(i), 0.62), z = sq(p.getZ(i), 0.62), e = Math.max(Math.abs(x), Math.abs(z)), y = p.getY(i), dent = y > 0 ? 0.42 * Math.exp(-(x * x * 5 + z * z * 7)) : 0;
    p.setXYZ(i, x * (1 - 0.05 * Math.abs(z)), sq(y, 0.8) * (1 - 0.35 * e * e) - dent + 0.05 * Math.sin(x * 9) * e, z * (1 - 0.06 * Math.abs(x))); }
  g.computeVertexNormals(); return g;
};
const Bed: React.FC<{ p: V3 }> = ({ p }) => {
  const wood = tm('bed2_wood', woodT(), { rough: 0.5, bump: 0.6 }), linen = tm('bed2_linen', null, { color: '#FBF6EC', rough: 0.95 }), sheet = tm('bed2_sheet', null, { color: '#DCE8F4', rough: 0.95 });
  const quilt = tm('bed2_quilt', quiltT(), { rough: 0.95, bump: 0.7, side: THREE.DoubleSide }), qg = useMemo(quiltGeo, []), pg = useMemo(pillowGeo, []);
  return (
    <group position={p} rotation={[0, 0.35, 0]}>
      {[-1, 1].map((k) => <group key={k}>
        <RBox p={[k * 0.53, 0.62, -0.97]} a={[0.1, 1.24, 0.1]} m={wood} r={0.025} /><mesh position={[k * 0.53, 1.28, -0.97]} material={wood} castShadow><sphereGeometry args={[0.068, 24, 16]} /></mesh>
        <RBox p={[k * 0.53, 0.33, 1.0]} a={[0.1, 0.66, 0.1]} m={wood} r={0.025} /><mesh position={[k * 0.53, 0.7, 1.0]} material={wood} castShadow><sphereGeometry args={[0.06, 24, 16]} /></mesh>
        <RBox p={[k * 0.51, 0.33, 0]} a={[0.05, 0.17, 1.9]} m={wood} r={0.02} />
      </group>)}
      <RBox p={[0, 1.12, -0.97]} a={[1.0, 0.11, 0.06]} m={wood} r={0.03} /><RBox p={[0, 0.42, -0.97]} a={[1.0, 0.1, 0.05]} m={wood} r={0.02} />
      {[-0.36, -0.18, 0, 0.18, 0.36].map((x) => <RBox key={x} p={[x, 0.77, -0.97]} a={[0.11, 0.64, 0.03]} m={wood} r={0.014} />)}
      <RBox p={[0, 0.44, 1.0]} a={[1.0, 0.3, 0.05]} m={wood} r={0.025} />
      <RBox p={[0, 0.5, 0.01]} a={[0.98, 0.29, 1.9]} m={linen} r={0.09} />
      <RBox p={[0, 0.653, -0.44]} a={[1.0, 0.045, 0.24]} m={sheet} r={0.02} />
      <mesh geometry={qg} material={quilt} castShadow receiveShadow />
      {[-1, 1].map((k) => <mesh key={k} geometry={pg} material={linen} position={[k * 0.24, 0.735, -0.72]} rotation={[0.34, k * -0.06, k * 0.03]} scale={[0.225, 0.1, 0.165]} castShadow receiveShadow />)}
    </group>
  );
};
export default Bed;
