// Bookshelf full of books
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd, lerp, col } from '../../kit/core';
import { RBox, Turned, Many } from '../../kit/shapes';
import { wood, cloth } from '../../kit/surfaces';

const K = 'bookshelf_';
const Model: React.FC<{ p?: V3; color?: string; seed?: number }> = ({ p = [0, 0, 0], color = '#9A6A40', seed = 1 }) => {
  const w = wood(color, 0.55), B = useMemo(() => { const o: { x: number; y: number; w: number; h: number; d: number; r: number; c: string }[] = [], C = ['#B8402E', '#2E5A7A', '#E2A83A', '#3E6E4E', '#EDE4D0', '#6A3A5A', '#D8703A', '#22303A', '#8AA8B0']; let q = seed * 500; for (let s = 0; s < 5; s++) { let x = -0.43; const stop = [0.43, 0.1, 0.43, 0.2, 0.36][s]; while (x < stop) { const t = lerp(0.018, 0.05, rnd(q++)), h = lerp(0.2, 0.3, rnd(q++)); if (x + t > stop) break; o.push({ x: x + t / 2, y: 0.085 + s * 0.36, w: t, h, d: lerp(0.17, 0.23, rnd(q++)), r: 0, c: C[Math.floor(rnd(q++) * 9)] }); x += t + 0.0015; } } return o; }, [seed]), g = useMemo(() => new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), []);
  return <group position={p}>
    {[-0.46, 0.46].map((x) => <RBox key={x} p={[x, 0.925, 0]} a={[0.028, 1.85, 0.3]} m={wood(color, 0.55, true)} r={0.006} />)}{[0, 1, 2, 3, 4, 5].map((i) => <RBox key={i} p={[0, 0.07 + i * 0.353, 0]} a={[0.9, 0.024, 0.29]} m={w} r={0.005} />)}<RBox p={[0, 0.93, -0.142]} a={[0.92, 1.8, 0.012]} m={wood('#6E4A2C', 0.8, true)} r={0.003} /><RBox p={[0, 0.03, 0.1]} a={[0.9, 0.06, 0.02]} m={w} r={0.004} />
    <Many n={B.length} g={g} m={tm(K + 'book', ct(K + 'book', 64, 256, (c) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 64, 256); c.fillStyle = 'rgba(0,0,0,0.35)'; [24, 34, 214].forEach((y) => c.fillRect(0, y, 64, 5)); c.fillStyle = 'rgba(255,240,190,0.55)'; c.fillRect(22, 70, 20, 104); }), { rough: 0.75, noBump: true })} tint={(i) => B[i].c} put={(i, o) => { const b = B[i]; o.position.set(b.x, b.y - 0.002, 0.13 - b.d / 2); o.scale.set(b.w, b.h, b.d); }} />
    <Turned p={[0.28, 0.437, 0.02]} line={[[0, 0], [0.05, 0], [0.09, 0.07], [0.085, 0.14], [0.045, 0.19], [0.055, 0.22], [0.045, 0.22], [0, 0.2]]} m={col('#D8784A', 0.4)} /><RBox p={[0.32, 1.225, 0.01]} a={[0.18, 0.15, 0.2]} m={cloth('#C8B48A')} r={0.012} />
  </group>;
};
export default Model;
