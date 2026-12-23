import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

type M = THREE.Material;
const Cyl: React.FC<{ p: V3; a: [number, number, number, number?]; m: M; r?: V3 }> = ({ p, a, m, r }) => <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[a[0], a[1], a[2], a[3] ?? 28]} /></mesh>;
const col = (c: string, rough = 0.7, metal = 0) => tm('c' + c + rough + metal, null, { color: c, rough, metal, env: metal ? 2 : 1 });
const Pic: React.FC<{ p: V3; w: number; h: number; m: M; r?: V3; s?: number }> = ({ p, w, h, m, r, s = 1 }) => (s <= 0 ? null : <mesh position={p} rotation={r ?? [0, 0, 0]} material={m} scale={s} receiveShadow><planeGeometry args={[w, h]} /></mesh>);
const lit = (key: string, tex: THREE.Texture, emi = 0.25) => tm('lit_' + key, tex, { rough: 0.7, emissive: '#FFFFFF', emi, emiMap: true, noBump: true });
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const boardT = (key: string, lines: [string, number, string][], bg: string, w = 1024, h = 256, border = 'rgba(255,255,255,0.75)') => ct('bd_' + key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const tot = lines.reduce((a, l) => a + l[1] * 1.18, 0); let y = (h - tot) / 2;
  for (const [txt, size, col] of lines) { g.fillStyle = col; let sz = size; g.font = `900 ${sz}px ${F}`; while (g.measureText(txt).width > w - 70) { sz -= 3; g.font = `900 ${sz}px ${F}`; } g.fillText(txt, w / 2, y + size * 0.62); y += size * 1.18; }
});
const Drum: React.FC<{ p: V3; c?: string; s?: number; lab?: boolean }> = ({ p, c = '#F2C24A', s = 1, lab }) => <group position={p} scale={s}><Cyl p={[0, 0.44, 0]} a={[0.29, 0.29, 0.88, 40]} m={col(c, 0.4, 0.35)} />{[0.03, 0.3, 0.58, 0.86].map((rib) => <mesh key={'rib' + rib} position-y={rib} rotation-x={Math.PI / 2} material={col(c, 0.35, 0.45)} castShadow><torusGeometry args={[0.292, 0.016, 8, 40]} /></mesh>)}<Cyl p={[0, 0.875, 0]} a={[0.27, 0.27, 0.02, 40]} m={col('#2A2630', 0.6)} />{lab && <Pic p={[0, 0.44, 0.296]} w={0.3} h={0.2} m={lit('oilL', boardT('oilL', [['OIL', 200, '#FFFFFF']], '#1E1A22', 480, 320), 0.3)} />}</group>;

export default Drum;
