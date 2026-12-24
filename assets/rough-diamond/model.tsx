// A rough diamond as it comes out of the ground: a pale, eight-sided crystal with rounded steps, half in the sand, catching the sun.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex, rnd } from '../../kit/core';
import { lump } from '../../kit/shapes';

const K = 'rough-diamond_';
const star = () => ct(K + 'star', 256, 256, (g) => { g.translate(128, 128); for (const [a, long, w] of [[0, 126, 5], [90, 126, 5], [45, 56, 4], [135, 56, 4]]) { g.save(); g.rotate((a * Math.PI) / 180); const q = g.createLinearGradient(-long, 0, long, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-long, 0); g.lineTo(0, -w); g.lineTo(long, 0); g.lineTo(0, w); g.fill(); g.restore(); } });
/** sand: a little heap of sand and grit round it. deep: how far it is sunk, 0 to 1. */
const Model: React.FC<{ p?: V3; sand?: boolean; deep?: number; color?: string; ground?: string }> = ({ p = [0, 0, 0], sand = true, deep = 0.25, color = '#FFFFFF', ground = '#D9A468' }) => {
  const shine = useRef<THREE.Group>(null);
  const skin = useMemo(() => { const v = (y: number, r: number, n: number, off: number) => Array.from({ length: n }, (_, i) => { const a = ((i + off) / n) * Math.PI * 2, k = 0.92 + rnd(i * 3 + y * 90) * 0.16; return [Math.cos(a) * r * k, y + (rnd(i + r * 70) - 0.5) * 0.008, Math.sin(a) * r * k]; }), rows = [v(0.098, 0.034, 8, 0), v(0.06, 0.078, 8, 0.5), v(0.004, 0.106, 8, 0), v(-0.052, 0.074, 8, 0.5), v(-0.096, 0.026, 8, 0)], tri: number[][] = [], top = [0, 0.106, 0], low = [0, -0.1, 0]; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; tri.push(top, rows[0][j], rows[0][i], low, rows[4][i], rows[4][j]); for (let r = 0; r < 4; r++) { const A = rows[r], B = rows[r + 1]; if (r % 2 === 0) tri.push(A[i], A[j], B[i], A[j], B[j], B[i]); else tri.push(A[i], A[j], B[j], A[i], B[j], B[i]); } } const x = new THREE.BufferGeometry(), tone = ['#FFFFFF', '#D8F2FC', '#9AD6F0', '#5FB2DC', '#EAF9FF', '#B8E4F6'], c = new THREE.Color(); x.setAttribute('position', new THREE.Float32BufferAttribute(tri.flat(), 3)); x.setAttribute('color', new THREE.Float32BufferAttribute(tri.flatMap((_, i) => { c.set(tone[Math.floor(rnd(Math.floor(i / 3) * 1.7 + 4) * 6)]); return [c.r, c.g, c.b]; }), 3)); x.computeVertexNormals(); return x; }, []);
  const ice = tm(K + color, null, { color, rough: 0.12, metal: 0.05, env: 1.8, emissive: '#6EC4EC', emi: 0.22, side: THREE.DoubleSide }), grit = tm(K + 'g' + ground, null, { color: ground, rough: 1 }), pebble = useMemo(() => lump(0.3, 4, 1), []), heap = useMemo(() => { const g = new THREE.CircleGeometry(0.46, 48).rotateX(-Math.PI / 2), r = new THREE.RingGeometry(0.02, 0.46, 48, 14).rotateX(-Math.PI / 2); g.dispose(); const a = r.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), d = Math.hypot(x, z) / 0.46; a.setY(i, 0.045 * Math.max(0, 1 - d) ** 1.4 * (1 + 0.25 * Math.sin(x * 40 + z * 22)) + 0.001); } r.computeVertexNormals(); return r; }, []);
  const step = (t: number) => { shine.current?.children.forEach((o, i) => { const u = Math.max(0, Math.sin(t * 2.6 + i * 2.1)) ** 3; o.scale.setScalar(0.06 + u * [0.34, 0.2, 0.16][i]); o.rotation.z = t * 0.25 + i; }); }, y = 0.1 - deep * 0.09;
  ice.vertexColors = true;
  return <group position={p} userData={{ step }}>
    {sand && <><mesh geometry={heap} material={grit} receiveShadow />{Array.from({ length: 26 }, (_, i) => { const a = rnd(i) * 6.28, d = 0.13 + rnd(i + 50) * 0.32; return <mesh key={i} geometry={pebble} material={tm(K + 'p' + (i % 4), null, { color: ['#B77C4A', '#E0C49A', '#8E5E3C', '#CFA070'][i % 4], rough: 0.8 })} position={[Math.cos(a) * d, 0.012, Math.sin(a) * d]} scale={0.007 + rnd(i + 9) * 0.014} rotation={[i, i * 2, 0]} castShadow receiveShadow />; })}</>}
    <group position={[0, y, 0]} rotation={[0.24, 0.5, 0.3]}><mesh geometry={skin} material={ice} castShadow /></group>
    <group ref={shine}>{([[0.03, y + 0.075, 0.07], [-0.055, y + 0.02, 0.08], [0.06, y - 0.02, 0.075]] as V3[]).map((q, i) => <mesh key={i} position={q} scale={0.09} material={gm(K + 'star', star(), '#FFFFFF')}><planeGeometry args={[1, 1]} /></mesh>)}</group>
    <mesh position={[0, 0.17, 0.03]} material={gm(K + 'halo', glowTex(), '#A8DCF4', 0.28)}><planeGeometry args={[0.42, 0.32]} /></mesh>
  </group>;
};
export default Model;
