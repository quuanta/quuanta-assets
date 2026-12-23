// School table for two, with books. Children sit on the -z side.
import React from 'react';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Post, Turned } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'schooldesk_';
const Model: React.FC<{ p?: V3; books?: boolean; tray?: string; seed?: number }> = ({ p = [0, 0, 0], books = true, tray = '', seed = 0 }) => {
  const top = wood('#D9B06E', 0.38), edge = col('#2E3438', 0.6), leg = col('#7C858B', 0.35, 0.6, 1.4), page = tm(K + 'page', ct(K + 'page', 256, 180, (g) => { g.fillStyle = '#FBFAF4'; g.fillRect(0, 0, 256, 180); g.strokeStyle = '#9CC0DC'; g.lineWidth = 1.5; for (let y = 22; y < 180; y += 15) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } g.strokeStyle = '#3A4A7A'; g.lineWidth = 2.6; for (let y = 32; y < 130; y += 15) for (const x of [12, 140]) { g.beginPath(); g.moveTo(x, y); for (let k = 1; k < 24; k++) g.lineTo(x + k * 4, y + Math.sin(k * 1.9 + y) * 3.5); g.stroke(); } g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(124, 0, 8, 180); }), { rough: 0.9, noBump: true }), C = ['#C8452E', '#2E6A9A', '#3A8A54', '#E0A02E'];
  return <group position={p}>
    <RBox p={[0, 0.7, 0]} a={[1.24, 0.03, 0.56]} m={top} r={0.012} /><RBox p={[0, 0.7, 0]} a={[1.256, 0.022, 0.576]} m={edge} r={0.01} /><RBox p={[0, 0.63, 0.2]} a={[1.08, 0.08, 0.02]} m={leg} r={0.008} /><RBox p={[0, 0.63, -0.2]} a={[1.08, 0.05, 0.02]} m={leg} r={0.008} />
    {[-0.54, 0.54].map((x) => [0.21, -0.21].map((z) => <group key={x + '' + z}><Post p={[x, 0.3, z]} h={0.385} top={0.019} m={leg} /><Post p={[x, 0.03, z]} h={0.32} top={0.013} m={col('#C8CED1', 0.2, 0.85, 1.8)} /><Turned p={[x, 0, z]} line={[[0.02, 0], [0.024, 0.012], [0.016, 0.034]]} m={edge} /></group>))}
    {books && [-0.32, 0.3].map((x, i) => <group key={x} position={[x, 0.716, -0.06]} rotation-y={(i ? -0.12 : 0.1) + seed * 0.05}><RBox p={[0, 0.005, 0]} a={[0.32, 0.01, 0.22]} m={col(C[(seed + i) % 4], 0.6)} r={0.003} /><RBox p={[0, 0.013, 0]} a={[0.3, 0.012, 0.205]} m={page} r={0.003} /><group position={[0.2, 0.004, 0.02]} rotation={[0, 0.4, Math.PI / 2]}><mesh material={col('#F2B21E', 0.5)} castShadow><cylinderGeometry args={[0.0045, 0.0045, 0.17, 6]} /></mesh></group></group>)}
    {books && <group position={[0.02, 0.716, 0.15]}>{[0, 1, 2].map((i) => <RBox key={i} p={[0.01 * i, 0.014 + i * 0.027, 0]} a={[0.2, 0.025, 0.14]} m={col(C[(seed + i + 1) % 4], 0.6)} r={0.004} rot={[0, i * 0.15 + 0.1, 0]} />)}</group>}
    {tray && <group position={[-0.42, 0.716, 0.15]}><RBox p={[0, 0.01, 0]} a={[0.26, 0.02, 0.18]} m={col(tray, 0.5)} r={0.008} />{[[0, 0.09, 0.26, 0.014], [0, -0.09, 0.26, 0.014], [0.126, 0, 0.014, 0.18], [-0.126, 0, 0.014, 0.18]].map(([x, z, a, b], i) => <RBox key={i} p={[x, 0.05, z]} a={[a, 0.1, b]} m={col(tray, 0.5)} r={0.005} />)}{[0, 1, 2, 3, 4].map((i) => <Post key={i} p={[-0.08 + i * 0.04, 0.02, i % 2 ? 0.03 : -0.02]} h={0.14} top={0.006} m={col(C[i % 4], 0.5)} r={[0.15 * (i % 3 - 1), 0, 0.12 * (i % 2 ? 1 : -1)]} />)}</group>}
  </group>;
};
export default Model;
