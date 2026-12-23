// The two-storey stone house at Kolmanskop, from photos. ruin 0 = lived in, about 1912; ruin 1 = today: no glass, stained, sills gone.
// Faces +z, about 13 m wide. Sand drifts are the film's own.
import React from 'react';
import * as THREE from 'three';
import { V3, rnd } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { RBox } from '../../kit/shapes';
const K = 'kolmanskop-house1_';
const wallT = (ruin: boolean) => ct(K + 'wall' + ruin, 1024, 1024, (g, r) => { g.fillStyle = ruin ? '#C9A66E' : '#F0DDAE'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 700; i++) { g.fillStyle = r() < 0.5 ? 'rgba(120,84,44,0.05)' : 'rgba(255,240,210,0.07)'; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 10 + r() * 70, 6 + r() * 40, r() * 3, 0, 7); g.fill(); }
  if (ruin) { for (let i = 0; i < 46; i++) { const x = r() * 1024, h = 160 + r() * 620; const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, 'rgba(84,56,34,0.42)'); l.addColorStop(1, 'rgba(84,56,34,0)'); g.fillStyle = l; g.fillRect(x, 0, 8 + r() * 34, h); }
    for (let i = 0; i < 16; i++) { g.fillStyle = '#9A7850'; g.beginPath(); const x = r() * 1024, y = r() * 1024; g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo(x + (r() - 0.5) * 130, y + (r() - 0.5) * 110); g.fill(); } } });
const tinT = (c: string, rust: boolean) => ct(K + 'tin' + c + rust, 512, 512, (g, r) => { for (let x = 0; x < 512; x += 16) { const l = g.createLinearGradient(x, 0, x + 16, 0); l.addColorStop(0, c); l.addColorStop(0.5, '#FFFFFF'); l.addColorStop(1, c); g.fillStyle = c; g.fillRect(x, 0, 16, 512); g.globalAlpha = 0.35; g.fillStyle = l; g.fillRect(x, 0, 16, 512); g.globalAlpha = 1; } if (rust) for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(130,66,30,${0.1 + r() * 0.3})`; g.fillRect(r() * 512, r() * 512, 10 + r() * 60, 20 + r() * 130); } });
const Box: React.FC<{ p: V3; a: V3; m: THREE.Material; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
// a hipped roof
export const Hip: React.FC<{ p: V3; w: number; d: number; h: number; m: THREE.Material }> = ({ p, w, d, h, m }) => { const g = React.useMemo(() => { const W = w / 2, D = d / 2, R = Math.max(0.2, W - D * 0.95), v: Record<string, number[]> = { a: [-W, 0, D], b: [W, 0, D], c: [W, 0, -D], e: [-W, 0, -D], r: [-R, h, 0], s: [R, h, 0] }, f = ['a', 'b', 's', 'a', 's', 'r', 'b', 'c', 's', 'c', 'e', 'r', 'c', 'r', 's', 'e', 'a', 'r'], o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(f.flatMap((k) => v[k]), 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(f.flatMap((k) => [(v[k][0] + v[k][2]) / 4, v[k][1] / h]), 2)); o.computeVertexNormals(); return o; }, [w, d, h]); return <mesh geometry={g} position={p} material={m} castShadow receiveShadow />; };
const House: React.FC<{ p?: V3; r?: number; ruin?: number; lit?: boolean }> = ({ p = [0, 0, 0], r = 0, ruin = 0, lit = false }) => { const old = ruin > 0.5, W = 13, D = 10, H = 7.6;
  const wall = tm(K + 'w' + old, wallT(old), { rough: 0.95, rep: [2, 1.2], bump: 2 }), quoin = tm(K + 'q' + old, wallT(true), { rough: 0.95, bump: 3, color: old ? '#D8C4A4' : '#FFF2DC' }), wood = tm(K + 'wd' + old, null, { color: old ? '#7A5E46' : '#F6F0E0', rough: 0.8 }), roof = tm(K + 'r' + old, tinT(old ? '#A8977C' : '#C8CCC8', old), { rough: 0.6, metal: 0.25, rep: [2, 1] }), hole = tm(K + 'hole', null, { color: '#1A130E', rough: 1 }), glass = tm(K + 'gl' + lit, null, lit ? { color: '#FFD890', emissive: '#FFB84A', emi: 1.1 } : { color: '#4A6A7A', rough: 0.1, metal: 0.4, env: 3 });
  const Win: React.FC<{ x: number; y: number; z: number; h?: number; ry?: number; k: number }> = ({ x, y, z, h = 1.75, ry = 0, k }) => <group position={[x, y, z]} rotation={[0, ry, 0]}><Box p={[0, 0, -0.02]} a={[1.05, h, 0.14]} m={old ? hole : glass} /><RBox p={[0, h / 2 + 0.14, 0.06]} a={[1.5, 0.28, 0.2]} m={quoin} r={0.03} /><RBox p={[0, -h / 2 - 0.08, 0.1]} a={[1.4, 0.14, 0.28]} m={quoin} r={0.03} />
    {[-0.5, 0.5].map((q) => <Box key={q} p={[q, 0, 0.07]} a={[0.09, h, 0.08]} m={wood} />)}{(!old || rnd(k) > 0.35) && <Box p={[0, 0, 0.07]} a={[0.07, h, 0.06]} m={wood} />}{(!old || rnd(k + 9) > 0.5) && <Box p={[0, h * 0.18, 0.07]} a={[1, 0.06, 0.06]} m={wood} />}</group>;
  return <group position={p} rotation={[0, r, 0]}>
    <Box p={[0, 0.3, 0]} a={[W + 0.4, 0.6, D + 0.4]} m={quoin} /><Box p={[-2.2, 0.6 + H / 2, 0]} a={[W - 4.4, H, D]} m={wall} /><Box p={[4.3, 0.6 + H / 2, -1.3]} a={[4.4, H, D - 2.6]} m={wall} />
    {([[-6.5, 5], [2.1, 5], [-6.5, -5], [6.5, -5], [6.5, 2.4]] as const).flatMap(([x, z]) => Array.from({ length: 13 }, (_, i) => <RBox key={x + '_' + z + '_' + i} p={[x, 0.9 + i * 0.585, z]} a={[i % 2 ? 0.75 : 0.5, 0.5, i % 2 ? 0.5 : 0.75]} m={quoin} r={0.04} />))}
    <Box p={[-2.2, 4.35, 5.02]} a={[W - 4.3, 0.2, 0.14]} m={quoin} />
    {[-5, -2.4, 0.4].flatMap((x, i) => [2.3, 6.1].map((y) => <Win key={x + '_' + y} x={x} y={y} z={5.02} k={i * 3 + y} />))}
    {[-3, 0.2, 3].flatMap((z, i) => [2.3, 6.1].map((y) => <Win key={'s' + z + y} x={-6.52} y={y} z={z} ry={-Math.PI / 2} k={i + y * 2} />))}{[-3, 0].flatMap((z, i) => [2.3, 6.1].map((y) => <Win key={'e' + z + y} x={6.52} y={y} z={z} ry={Math.PI / 2} k={i + y * 5} />))}
    {/* the loggia: three round arches below, a balcony on square posts above */}
    <Box p={[4.3, 4.4, 3.7]} a={[4.6, 0.3, 2.8]} m={quoin} /><Box p={[4.3, 0.55, 3.7]} a={[4.6, 0.3, 2.8]} m={quoin} />
    {[2.35, 3.65, 4.95, 6.25].map((x) => <group key={x}><RBox p={[x, 1.9, 4.85]} a={[0.36, 2.5, 0.4]} m={wall} r={0.04} /><RBox p={[x, 6.3, 4.85]} a={[0.2, 3.5, 0.2]} m={wood} r={0.03} /></group>)}
    {[3, 4.3, 5.6].map((x) => <group key={x} position={[x, 3.12, 4.85]}><mesh material={wall} castShadow><torusGeometry args={[0.62, 0.17, 10, 24, Math.PI]} /></mesh><Box p={[0, 0.94, 0]} a={[1.32, 0.5, 0.36]} m={wall} /></group>)}
    <Box p={[4.3, 2, 2.42]} a={[1.2, 2.6, 0.12]} m={hole} /><Box p={[4.3, 6, 2.42]} a={[1.1, 2.4, 0.12]} m={hole} />
    <Box p={[4.3, 5.55, 4.85]} a={[4.1, 0.1, 0.12]} m={wood} />{Array.from({ length: 16 }, (_, i) => (old && rnd(i * 7) < 0.35 ? null : <Box key={i} p={[2.55 + i * 0.235, 5.05, 4.85]} a={[0.07, 0.95, 0.07]} m={wood} />))}
    <Hip p={[0, 0.6 + H, 0]} w={W + 1.7} d={D + 1.9} h={2.3} m={roof} /><Box p={[0, 0.55 + H, 0]} a={[W + 1.6, 0.14, D + 1.8]} m={wood} /><RBox p={[-2.6, 10.4, -0.4]} a={[0.8, 2, 0.8]} m={quoin} r={0.05} />
  </group>; };
export default House;
