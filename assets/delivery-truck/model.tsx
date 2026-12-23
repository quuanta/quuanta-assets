import React from 'react';
import * as THREE from 'three';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { V3 } from '../../kit/core';

const lit = (key: string, tex: THREE.Texture, emi = 0.25) => tm('lit_' + key, tex, { rough: 0.7, emissive: '#FFFFFF', emi, emiMap: true, noBump: true });
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const truckTex = () => ct('truckSide', 1024, 512, (g) => { g.fillStyle = '#C8281E'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#F8E8C8'; g.fillRect(0, 70, 1024, 372); g.textAlign = 'center'; g.fillStyle = '#A81A14'; g.font = `900 150px ${F}`; g.fillText('KALAHARI', 512, 230); g.fillText('HEAT', 512, 372); g.fillStyle = '#2E5A34'; g.font = `900 40px ${F}`; g.fillText('MADE IN WINDHOEK', 512, 424); });
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
type M = THREE.Material;
const Box: React.FC<{ p: V3; a: V3; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
const Pic: React.FC<{ p: V3; w: number; h: number; m: M; r?: V3; s?: number }> = ({ p, w, h, m, r, s = 1 }) => (s <= 0 ? null : <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} scale={s} receiveShadow><planeGeometry args={[w, h]} /></mesh>);
const boardT = (key: string, lines: [string, number, string][], bg: string, w = 1024, h = 256, border = 'rgba(255,255,255,0.75)') => ct('bd_' + key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const tot = lines.reduce((a, l) => a + l[1] * 1.18, 0); let y = (h - tot) / 2;
  for (const [txt, size, col] of lines) { g.fillStyle = col; let sz = size; g.font = `900 ${sz}px ${F}`; while (g.measureText(txt).width > w - 70) { sz -= 3; g.font = `900 ${sz}px ${F}`; } g.fillText(txt, w / 2, y + size * 0.62); y += size * 1.18; }
});
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const Truck: React.FC<{ x: number; z: number }> = ({ x, z }) => {
  const side = lit('truck', truckTex(), 0.12), red = col('#C8281E', 0.35, 0.2), rub = col('#1A1A1E', 0.9);
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, 1.62, 0.2]} a={[1.9, 2.0, 3.6]} m={col('#F0E2C4', 0.5)} />
      {[-1, 1].map((s) => <Pic key={s} p={[s * 0.955, 1.62, 0.2]} w={3.5} h={1.8} r={[0, (s * Math.PI) / 2, 0]} m={side} />)}
      <Pic p={[0, 1.62, 2.01]} w={1.8} h={1.8} m={lit('truckB', boardT('truckB', [['KALAHARI', 150, '#A81A14'], ['HEAT', 190, '#A81A14'], ['MADE IN WINDHOEK', 60, '#2E5A34']], '#F8E8C8', 768, 768, '#C8281E'), 0.15)} />
      <Box p={[0, 1.62, 2.015]} a={[0.025, 1.8, 0.012]} m={col('#5A3A28')} />
      <Box p={[0, 1.25, -2.25]} a={[1.8, 1.5, 1.2]} m={red} /><Box p={[0, 1.6, -2.86]} a={[1.6, 0.6, 0.04]} m={col('#2A3A4A', 0.1, 0.4)} />
      {[-1, 1].map((s) => <group key={s}><Box p={[s * 0.91, 1.6, -2.3]} a={[0.03, 0.5, 0.7]} m={col('#2A3A4A', 0.1, 0.4)} /><Box p={[s * 0.75, 0.62, 2.03]} a={[0.26, 0.13, 0.04]} m={tm('tail', null, { color: '#FF3A2A', emissive: '#FF2A1A', emi: 3 })} />
        {[-2.2, 0.9, 1.6].map((w) => <group key={w}><Cyl p={[s * 0.82, 0.42, w]} a={[0.42, 0.42, 0.28, 26]} r={[0, 0, Math.PI / 2]} m={rub} /><Cyl p={[s * 0.965, 0.42, w]} a={[0.18, 0.18, 0.02, 16]} r={[0, 0, Math.PI / 2]} m={col('#C8CCD4', 0.3, 0.9)} /></group>)}</group>)}
      <Box p={[0, 0.55, -0.2]} a={[1.5, 0.16, 5]} m={col('#2A2A30', 0.6, 0.4)} />
    </group>
  );
};

export default Truck;
