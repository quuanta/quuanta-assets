import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col, rnd, lerp } from '../../kit/core';

// Drawn at 1 to 50: 75 m high and about 380 m wide. Put it 300 m or more away.
const K = 'fuji_';
const Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const g = useMemo(() => { const N = 220, M = 90, v: number[] = [], c: number[] = [], x: number[] = [], q = new THREE.Color(), snow = ['#FBFCFF', '#E2EAF6'], rock = ['#5E7090', '#6E7E9A'], wood = ['#4A6A5A', '#5A7A5E'], pick = (L: string[], u: number) => q.set(L[0]).lerp(new THREE.Color(L[1]), u);
    const rib = (a: number) => Math.sin(a * 9 + 1) * 0.5 + Math.sin(a * 23 + 2) * 0.3 + Math.sin(a * 47) * 0.2;
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, u = j / M, r = 9 + 181 * u, k = rib(a), h = 75 * Math.pow(1 - u, 1.95) + 0.2 * (1 - u) - (j === 0 ? 1.6 + k : 0) + k * 2.1 * Math.sin(Math.PI * Math.min(1, u * 2.6)) * (1 - u); v.push(Math.cos(a) * (r + k * 1.3), Math.max(0, h), Math.sin(a) * (r + k * 1.3)); const line = 41 + k * 9 + Math.sin(a * 71) * 3; h > line ? pick(snow, (k + 1) / 2) : h > 11 + k * 2 ? pick(rock, (k + 1) / 2) : pick(wood, rnd(i + j * 3)); c.push(q.r, q.g, q.b); }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; x.push(a, a + 1, b, a + 1, b + 1, b); } const top = v.length / 3; v.push(0, 71.5, 0); c.push(0.86, 0.9, 0.96); for (let i = 0; i < N; i++) x.push(top, i + 1, i);
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); m.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); m.setIndex(x); m.computeVertexNormals(); return m; }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), []);
  return <group position={p}><mesh geometry={g} material={mat} receiveShadow /></group>;
};
export default Model;
void K; void tm; void ct; void col; void lerp;
