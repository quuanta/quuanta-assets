// Independence Memorial Museum, Windhoek ("the coffee machine"): a sandstone-tiled slab with a tall opening, a curved drum hanging
// in it under a gold sun, midnight-blue glass at both sides, glass lifts on the outer edges. Drawn from photos; faces +z, about 34 m wide.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { photo } from '../../kit/photos';

const K = 'independence-museum1_';
const Box: React.FC<{ p: V3; a: V3; m: THREE.Material }> = ({ p, a, m }) => <mesh position={p} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const grid = (k: string, base: string, line: string, vary: number, n = 8) => ct(K + k, 1024, 1024, (g, r) => { g.fillStyle = line; g.fillRect(0, 0, 1024, 1024); const s = 1024 / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = new THREE.Color(base); c.offsetHSL(0, 0, (r() - 0.5) * vary); g.fillStyle = '#' + c.getHexString(); g.fillRect(x * s + 2, y * s + 2, s - 4, s - 4); } });
const Sun: React.FC<{ p: V3; s: number; m: THREE.Material }> = ({ p, s, m }) => <group position={p} scale={s}>
  <mesh material={m} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.62, 0.62, 0.16, 40]} /></mesh><mesh material={m} castShadow><torusGeometry args={[0.7, 0.09, 12, 48]} /></mesh>
  {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <mesh key={i} position={[Math.sin(a) * 1.05, Math.cos(a) * 1.05, 0]} rotation={[0, 0, -a]} material={m} castShadow><coneGeometry args={[0.15, 0.5, 4]} /></mesh>; })}</group>;
const Museum: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const tile = (w: number, h: number) => tm(K + 'stone' + w + '_' + h, grid('stone', '#DCC7A0', '#A8926E', 0.05), { rough: 0.42, env: 1.4, bump: 0.8, rep: [w / 10, h / 10] }), blue = (w: number, h: number) => tm(K + 'blue' + w + '_' + h, grid('blue', '#0E1A44', '#050A20', 0.05), { rough: 0.12, metal: 0.35, env: 3, noBump: true, rep: [w / 10, h / 10] });
  const dark = tm(K + 'dark', null, { color: '#0C1330', rough: 0.15, metal: 0.4, env: 2.5 }), under = tm(K + 'under', null, { color: '#4A4038', rough: 0.8 }), gold = tm(K + 'gold', null, { color: '#E0A92E', rough: 0.3, metal: 0.75, env: 2.5 }), glass = tm(K + 'lift', null, { color: '#7FB0C8', rough: 0.05, metal: 0.2, env: 3, transparent: true, opacity: 0.6 }), ring = tm(K + 'ring', null, { color: '#E8E8E4', rough: 0.4, metal: 0.3 }), base = tm(K + 'base', photo('concrete_pavement'), { rough: 0.9, rep: [8, 5], color: '#F4ECDE' });
  const W = 21, H = 38, D = 11, OW = 12.4, OT = 30.6, side = (W - OW) / 2, wall = tile(side, H), top = tile(OW, H - OT), R = 9.4, half = Math.asin(OW / 2 / R), zc = D / 2 - R * Math.cos(half) + 0.05;
  const drum = useMemo(() => (h: number) => new THREE.CylinderGeometry(R, R, h, 48, 1, true, -half, half * 2), [half]);
  const seg = (y0: number, y1: number, m: THREE.Material) => <mesh key={y0} geometry={drum(y1 - y0)} position={[0, (y0 + y1) / 2, zc]} material={m} castShadow receiveShadow />;
  return <group position={p}>
    <Box p={[0, 0.35, 1]} a={[37, 0.7, 20]} m={base} />{[0, 1, 2].map((k) => <Box key={k} p={[0, 0.12 + k * 0.2, 11.8 - k * 0.45]} a={[15, 0.24, 0.9]} m={base} />)}
    <group position={[0, 0.7, 0]}>
      {[1, -1].map((s) => <group key={s}>
        <Box p={[s * (OW / 2 + side / 2), H / 2, 0]} a={[side, H, D]} m={wall} />
        <Box p={[s * (W / 2 + 2.3), H / 2, -0.3]} a={[4.6, H, D - 0.6]} m={blue(4.6, H)} /><Box p={[s * (W / 2 + 4.9), H - 3.4, -0.3]} a={[1.5, 6.8, D - 0.6]} m={blue(1.5, 6.8)} />
        <mesh position={[s * (W / 2 + 5.1), (H - 6.8) / 2, 0.6]} material={glass}><cylinderGeometry args={[1.25, 1.25, H - 6.8, 28]} /></mesh>
        {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[s * (W / 2 + 5.1), 1 + i * 1.98, 0.6]} material={ring} castShadow><cylinderGeometry args={[1.4, 1.4, 0.2, 28]} /></mesh>)}
      </group>)}
      <Box p={[0, (OT + H) / 2, 0]} a={[OW, H - OT, D]} m={top} /><Box p={[0, 33.6, D / 2 + 0.01]} a={[OW, 1.1, 0.06]} m={dark} />
      <Box p={[0, 23, -1.2]} a={[OW, 15.2, D - 2.6]} m={dark} />
      {seg(14.2, 18.6, tile(OW, 4.4))}{seg(18.6, 19.9, dark)}{seg(19.9, 29.6, tile(OW, 9.7))}
      <Box p={[0, 14.25, -0.6]} a={[OW, 0.3, D - 1]} m={under} /><mesh position={[0, 14.24, zc]} rotation={[Math.PI / 2, 0, 0]} material={under}><circleGeometry args={[R, 48, Math.PI / 2 - half, half * 2]} /></mesh>
      <Box p={[0, 0.02, 0]} a={[OW, 0.06, D]} m={base} /><mesh position={[-1.4, 11.9, -1]} material={tile(6, 3)} castShadow><cylinderGeometry args={[4.6, 1.9, 2.6, 6]} /></mesh><mesh position={[-1.4, 5.3, -1]} material={tile(4, 11)} castShadow receiveShadow><cylinderGeometry args={[1.9, 1.9, 10.6, 6]} /></mesh>
      <Sun p={[0, 24.7, zc + R + 0.12]} s={1.25} m={gold} />
    </group>
  </group>;
};
export default Museum;
