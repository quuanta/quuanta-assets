// Wooden crate of vegetables
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, rnd, lerp } from '../../kit/core';
import { RBox, Many } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'produce-crate_';
const Model: React.FC<{ p?: V3; food?: 'orange' | 'onion' | 'tomato' | 'empty' }> = ({ p = [0, 0, 0], food = 'orange' }) => {
  const w = wood('#C49A66', 0.85), C = { orange: ['#E0700E', '#EC8A1E', 0.05], onion: ['#B8743A', '#D49A5A', 0.045], tomato: ['#CC2A1C', '#E4452E', 0.045], empty: ['#FFFFFF', '#FFFFFF', 0.05] }[food] as [string, string, number], ball = useMemo(() => new THREE.SphereGeometry(1, 18, 14), []);
  return <group position={p}>
    {[0.05, 0.15, 0.25].map((y) => <group key={y}>{[-0.19, 0.19].map((z) => <RBox key={z} p={[0, y, z]} a={[0.6, 0.078, 0.012]} m={w} r={0.004} />)}{[-0.294, 0.294].map((x) => <RBox key={x} p={[x, y, 0]} a={[0.012, 0.078, 0.37]} m={w} r={0.004} />)}</group>)}
    {[-1, 1].flatMap((x) => [-1, 1].map((z) => <RBox key={x + '_' + z} p={[x * 0.27, 0.15, z * 0.165]} a={[0.035, 0.3, 0.035]} m={wood('#A87E4E', 0.85)} r={0.005} />))}{[-0.15, -0.05, 0.05, 0.15].map((z) => <RBox key={z} p={[0, 0.02, z]} a={[0.58, 0.012, 0.085]} m={w} r={0.004} />)}
    {food !== 'empty' && <Many n={66} g={ball} m={tm(K + food, null, { color: '#FFFFFF', rough: 0.55, env: 0.6 })} tint={(i) => (rnd(i) < 0.5 ? C[0] : C[1])} put={(i, o) => { const L = i < 40 ? 0 : i < 58 ? 1 : 2, at = [0, 40, 58][L], cols = [8, 6, 4][L], j = i - at, rows = [5, 3, 2][L]; o.position.set(((j % cols) - (cols - 1) / 2) * 0.069 + (rnd(i) - 0.5) * 0.012, 0.245 + L * 0.058 + rnd(i + 0.3) * 0.012, (Math.floor(j / cols) - (rows - 1) / 2) * 0.072 + (rnd(i + 0.6) - 0.5) * 0.012); o.scale.setScalar(C[2] * lerp(0.75, 0.85, rnd(i + 0.8))); }} />}
  </group>;
};
export default Model;
