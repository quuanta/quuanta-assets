// A small black tank engine and a water wagon, about 1910. Drives toward +x; wheels stand on y 0 (rail top). spin turns the wheels, t moves the smoke.
import React from 'react';
import * as THREE from 'three';
import { V3, rnd } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { RBox } from '../../kit/shapes';
const K = 'steam-loco1_';
const Cy: React.FC<{ p: V3; a: [number, number, number, number?]; m: THREE.Material; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const label = (s: string) => ct(K + 'lb' + s, 1024, 256, (g) => { g.fillStyle = '#F2E6C8'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#1E3A5A'; g.textAlign = 'center'; g.font = '900 190px "InterLocal", "Helvetica Neue", Arial, sans-serif'; g.fillText(s, 512, 194); });
const Wheel: React.FC<{ x: number; z: number; R: number; spin: number; red: THREE.Material; rim: THREE.Material }> = ({ x, z, R, spin, red, rim }) => <group position={[x, R, z]} rotation={[0, 0, -spin]}><mesh material={rim} castShadow><torusGeometry args={[R - 0.05, 0.055, 10, 32]} /></mesh>{[0, 1, 2, 3].map((i) => <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]} material={red}><boxGeometry args={[R * 1.85, 0.06, 0.05]} /></mesh>)}<Cy p={[0, 0, 0]} a={[0.1, 0.1, 0.12, 16]} m={red} r={[Math.PI / 2, 0, 0]} /></group>;
const Loco: React.FC<{ p?: V3; r?: number; spin?: number; t?: number; tag?: string; wagon?: boolean }> = ({ p = [0, 0, 0], r = 0, spin = 0, t = 0, tag = 'WATER', wagon = true }) => {
  const blk = tm(K + 'blk', null, { color: '#2E3238', rough: 0.4, metal: 0.35, env: 2 }), red = tm(K + 'red', null, { color: '#B8322A', rough: 0.5 }), rim = tm(K + 'rim', null, { color: '#8A9098', rough: 0.3, metal: 0.7, env: 2 }), brass = tm(K + 'br', null, { color: '#E0AE3E', rough: 0.25, metal: 0.7, env: 2.5 }), grn = tm(K + 'gr', null, { color: '#2E5A44', rough: 0.45, metal: 0.1, env: 1.5 }), wood = tm(K + 'wd', null, { color: '#8A6442', rough: 0.9 }), tank = tm(K + 'tk', null, { color: '#7A96A8', rough: 0.5, metal: 0.3 });
  return <group position={p} rotation={[0, r, 0]}>
    <RBox p={[0, 0.95, 0]} a={[5.2, 0.24, 1.7]} m={blk} r={0.04} /><RBox p={[2.62, 0.85, 0]} a={[0.16, 0.36, 1.9]} m={red} r={0.04} />{[-0.55, 0.55].map((z) => <Cy key={z} p={[2.8, 0.88, z]} a={[0.16, 0.16, 0.24]} m={blk} r={[0, 0, Math.PI / 2]} />)}
    <Cy p={[0.95, 1.85, 0]} a={[0.66, 0.66, 3, 36]} m={blk} r={[0, 0, Math.PI / 2]} /><Cy p={[2.48, 1.85, 0]} a={[0.6, 0.6, 0.1, 36]} m={rim} r={[0, 0, Math.PI / 2]} />{[0, 0.9, 1.8].map((x) => <Cy key={x} p={[x, 1.85, 0]} a={[0.675, 0.675, 0.07, 36]} m={brass} r={[0, 0, Math.PI / 2]} />)}
    <Cy p={[2, 2.95, 0]} a={[0.19, 0.15, 1.1]} m={blk} /><Cy p={[2, 3.5, 0]} a={[0.27, 0.2, 0.16]} m={brass} /><mesh position={[0.95, 2.5, 0]} material={brass} castShadow><sphereGeometry args={[0.32, 24, 16]} /></mesh><Cy p={[2.6, 2.6, 0]} a={[0.15, 0.15, 0.16]} m={brass} r={[0, 0, Math.PI / 2]} />
    {[-0.85, 0.85].map((z) => <RBox key={z} p={[0.6, 1.5, z]} a={[2.3, 0.85, 0.36]} m={grn} r={0.05} />)}
    <RBox p={[-1.75, 1.6, 0]} a={[1.7, 1.1, 1.8]} m={grn} r={0.05} />{[-2.5, -1].flatMap((x) => [-0.8, 0.8].map((z) => <RBox key={x + '_' + z} p={[x, 2.6, z]} a={[0.1, 1.2, 0.1]} m={grn} r={0.02} />))}<RBox p={[-1.75, 3.24, 0]} a={[2.05, 0.12, 2.1]} m={blk} r={0.05} />
    {[-0.72, 0.72].flatMap((z) => [-1.5, -0.1, 1.3].map((x) => <Wheel key={x + '_' + z} x={x} z={z * 1.05} R={0.5} spin={spin} red={red} rim={rim} />))}{[-1, 1].map((s) => <mesh key={s} position={[-0.1 + 0.26 * Math.cos(spin), 0.5 - 0.26 * Math.sin(spin), s * 0.86]} material={rim} castShadow><boxGeometry args={[2.95, 0.1, 0.06]} /></mesh>)}
    {Array.from({ length: 9 }, (_, i) => { const u = (t * 0.55 + i / 9) % 1; return <mesh key={i} position={[2 - u * 3.4, 3.7 + u * 2.3 + 0.2 * Math.sin(i * 3), (rnd(i) - 0.5) * 0.5]} material={tm(K + 'sm', null, { color: '#F4F0EC', rough: 1, transparent: true, opacity: 0.62 })}><sphereGeometry args={[0.2 + u * 0.62, 14, 10]} /></mesh>; })}
    {wagon && <group position={[-5.6, 0, 0]}><RBox p={[0, 0.85, 0]} a={[4.6, 0.2, 1.8]} m={wood} r={0.04} /><Cy p={[0, 1.9, 0]} a={[0.95, 0.95, 4.1, 40]} m={tank} r={[0, 0, Math.PI / 2]} />{[-1.7, 0, 1.7].map((x) => <Cy key={x} p={[x, 1.9, 0]} a={[0.97, 0.97, 0.09, 40]} m={rim} r={[0, 0, Math.PI / 2]} />)}<Cy p={[0, 2.95, 0]} a={[0.3, 0.3, 0.2]} m={rim} />
      <mesh position={[0, 1.9, 0.985]} material={tm(K + 'tag' + tag, label(tag), { rough: 0.7, noBump: true })}><planeGeometry args={[1.5, 0.42]} /></mesh>{[-0.75, 0.75].flatMap((z) => [-1.5, 1.5].map((x) => <Wheel key={x + '_' + z} x={x} z={z} R={0.38} spin={spin * 1.3} red={red} rim={rim} />))}<Cy p={[2.55, 0.85, 0]} a={[0.05, 0.05, 0.9]} m={rim} r={[0, 0, Math.PI / 2]} /></group>}
  </group>; };
export default Loco;
