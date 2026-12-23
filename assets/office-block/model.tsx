// BACKGROUND ONLY, never with a company name: a named building must be modelled from photos of the real one.
// A clean city-centre block: real facade photo on the upper floors, glazed street level, parapet and roof plant. Faces +z.
// `front` picks the facade (see kit/assets FRONTS), `floors` the height.
import React from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { photo } from '../../kit/photos';

const K = 'office-block1_';
const Box: React.FC<{ p: V3; a: V3; m: THREE.Material | THREE.Material[] }> = ({ p, a, m }) => <mesh position={p} material={m} castShadow receiveShadow><boxGeometry args={a} /></mesh>;
// metres covered by one copy of the photo, and the floors in it
const SPAN: Record<string, [number, number]> = { Facade001: [14, 14], Facade006: [14, 14], Facade018A: [14, 14], Facade020A: [14, 14], Facade022A: [14, 14] };
const Office: React.FC<{ p?: V3; w?: number; d?: number; floors?: number; front?: string; trim?: string; tint?: string; }> = ({ p = [0, 0, 0], w = 16, d = 13, floors = 10, front = 'Facade006', trim = '#F4F0E6', tint = '#FFFFFF' }) => {
  const [sx, sy] = SPAN[front] ?? [14, 14], G = 4.4, H = floors * 3.4, face = (len: number) => tm(K + front + tint + len + '_' + H, photo(front), { rough: 0.42, metal: 0.05, env: 1.6, bump: 1, color: tint, rep: [Math.max(1, Math.round((len / sx) * 2) / 2), Math.max(1, Math.round((H / sy) * 2) / 2)] });
  const stone = tm(K + 'stone' + trim, photo('painted_plaster_wall'), { rough: 0.85, rep: [4, 1], color: trim }), roof = tm(K + 'roof', photo('concrete_pavement'), { rough: 0.95, rep: [3, 3], color: '#B8B4AC' }), glass = tm(K + 'glass', null, { color: '#27414E', rough: 0.06, metal: 0.5, env: 3 }), steel = tm(K + 'steel', null, { color: '#AEB4B6', rough: 0.4, metal: 0.6, env: 2 });
  const n = Math.max(3, Math.round(w / 3.2)), F = face(w), S = face(d);
  return <group position={p}>
    <Box p={[0, G / 2, 0]} a={[w - 1.2, G, d - 1.2]} m={glass} />
    {Array.from({ length: n + 1 }, (_, i) => -w / 2 + 0.35 + (i * (w - 0.7)) / n).flatMap((x) => [1, -1].map((s) => <Box key={x + '_' + s} p={[x, G / 2, s * (d / 2 - 0.35)]} a={[0.6, G, 0.6]} m={stone} />))}
    <Box p={[0, G + 0.3, 0]} a={[w + 0.5, 0.6, d + 0.5]} m={stone} /><Box p={[0, G - 0.35, d / 2 + 0.9]} a={[w * 0.4, 0.2, 2.2]} m={steel} />
    <Box p={[0, G + 0.6 + H / 2, 0]} a={[w, H, d]} m={[S, S, roof, roof, F, F]} />
    <Box p={[0, G + 0.6 + H + 0.45, 0]} a={[w + 0.36, 0.9, d + 0.36]} m={stone} /><Box p={[-w * 0.18, G + H + 2.7, -d * 0.1]} a={[w * 0.36, 2.6, d * 0.4]} m={stone} />
    {[0.12, 0.28].map((q) => <Box key={q} p={[w * q, G + H + 2, d * 0.12]} a={[1.6, 1.2, 1.6]} m={steel} />)}
    <mesh position={[-w * 0.18, G + H + 6, -d * 0.1]} material={steel} castShadow><cylinderGeometry args={[0.05, 0.09, 4.4, 8]} /></mesh>
  </group>;
};
export default Office;
