// Market umbrella
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { V3, col } from '../../kit/core';
import { Post, Bend, Turned, Shape } from '../../kit/shapes';
import { wood, cloth, concrete } from '../../kit/surfaces';

const panel = (i: number) => { const g = new THREE.BufferGeometry(), v: number[] = [], N = 10, rad = 1.35; const P = (u: number, t: number) => { const ang = (i + t) * (Math.PI / 4), sag = Math.sin(t * Math.PI) * 0.055 * u, rr = rad * u * (1 - Math.sin(t * Math.PI) * 0.05 * u); return [Math.sin(ang) * rr, 2.45 - 0.5 * u * u - 0.06 * u - sag, Math.cos(ang) * rr]; }; for (let r = 0; r < N; r++) for (let q = 0; q < 6; q++) { const A = P(r / N, q / 6), B = P((r + 1) / N, q / 6), C = P((r + 1) / N, (q + 1) / 6), D = P(r / N, (q + 1) / 6); v.push(...A, ...B, ...C, ...A, ...C, ...D); } g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(v.filter((_, k) => k % 3 !== 1), 2)); const w = mergeVertices(g, 1e-4); w.computeVertexNormals(); return w; };
const Model: React.FC<{ p?: V3; a?: string; b?: string }> = ({ p = [0, 0, 0], a = '#2E7AA8', b = '#F6EEDC' }) => {
  const P = useMemo(() => Array.from({ length: 8 }, (_, i) => panel(i)), []), steel = col('#D8DCDE', 0.35, 0.6);
  return <group position={p}>
    <Turned line={[[0, 0], [0.27, 0], [0.28, 0.04], [0.24, 0.08], [0.06, 0.11], [0.05, 0.3], [0, 0.3]]} m={concrete('#C8C4BC')} /><Post p={[0, 0.1, 0]} h={2.4} top={0.022} m={steel} />
    {P.map((g, i) => <Shape key={i} g={g} m={cloth(i % 2 ? a : b)} />)}{Array.from({ length: 8 }, (_, i) => { const s = Math.sin(i * Math.PI / 4), c = Math.cos(i * Math.PI / 4); return <group key={i}><Bend at={[[0, 2.42, 0], [s * 0.7, 2.27, c * 0.7], [s * 1.34, 1.87, c * 1.34]]} r={0.007} m={steel} /><Bend at={[[0, 1.8, 0], [s * 0.35, 2.02, c * 0.35], [s * 0.7, 2.25, c * 0.7]]} r={0.006} m={steel} /></group>; })}<Post p={[0, 1.76, 0]} h={0.07} top={0.036} m={col('#33393D', 0.5)} /><Post p={[0, 2.42, 0]} h={0.12} top={0.012} foot={0.03} m={wood('#A8693A')} />
  </group>;
};
export default Model;
